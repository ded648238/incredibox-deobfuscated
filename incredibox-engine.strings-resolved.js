// ===========================================================================
// Incredibox RUS (Wildroid.ru, id_port=1754) — JS игровой движок (deobfuscated)
// Версия ДО ренейминга: строки полностью раскрыты (10 040 подстановок, сдвиг 461),
// 30 while/switch-автоматов развёрнуты, 55 opaque-предикатов удалены,
// 237 хелпер-обёрток инлайннуты, 1568 hex -> десятичные, 6004 ["prop"] -> .prop,
// prettier, node --check OK. Идентификаторы НЕ переименованы (эталон строк).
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

var yB = a5;
(function (a6, a7) {
  var yj = a5,
    a8 = a6();
  while (true) {
    try {
      var a9 =
        -parseInt("109184uVwzgz") / 1 +
        (parseInt("2RhNyGG") / 2) * (-parseInt("227235DKVWSc") / 3) +
        parseInt("1251216kmjjXl") / 4 +
        parseInt("318710JrkMFy") / 5 +
        (-parseInt("1711104DiLnId") / 6) * (-parseInt("7xVnCKg") / 7) +
        (parseInt("1260944UdbWKm") / 8) * (parseInt("9MJmAgR") / 9) +
        -parseInt("4194760BhnVzG") / 10;
      if (a9 === a7) break;
      else a8.push(a8.shift());
    } catch (ab) {
      a8.push(a8.shift());
    }
  }
})(a4, 214943);
var g6 = (function () {
    var a6 = true;
    return function (a7, a8) {
      var a9 = a6
        ? function () {
            var yk = a5;
            {
              if (a8) {
                var ab = a8.apply(a7, arguments);
                return ((a8 = null), ab);
              }
            }
          }
        : function () {};
      return ((a6 = false), a9);
    };
  })(),
  g7 = g6(this, function () {
    var yq = a5;
    return g7
      .toString()
      .search("(((.+)+)+)+$")
      .toString()
      .constructor(g7)
      .search("(((.+)+)+)+$");
  });
g7();
var g8 = (function () {
    var yv = a5,
      a6 = {
        sJSRA: "ofJns",
      },
      a7 = true;
    return function (a8, a9) {
      if ("ofJns" !== a6.sJSRA) return a7;
      else {
        var ab = a7
          ? function () {
              var yw = a5;
              if (a9) {
                var ah = a9.apply(a8, arguments);
                return ((a9 = null), ah);
              }
            }
          : function () {};
        return ((a7 = false), ab);
      }
    };
  })(),
  g9 = g8(this, function () {
    var yx = a5,
      a6 = {
        nwlif: function (aq, av) {
          return aq + av;
        },
        qosjB: "trace",
      },
      a7 = function () {
        var yy = yx,
          aq;
        try {
          aq = Function(
            a6.nwlif(
              a6.nwlif(
                "return (function() ",
                '{}.constructor("return this")( )',
              ),
              ");",
            ),
          )();
        } catch (av) {
          aq = window;
        }
        return aq;
      },
      a8 = a7(),
      a9 = (a8.console = a8.console || {}),
      ab = ["log", "warn", "info", "error", "exception", "table", a6.qosjB];
    for (var ag = 0; ag < ab.length; ag++) {
      var ah = g8.constructor.prototype.bind(g8),
        aj = ab[ag],
        ak = a9[aj] || ah;
      ah.__proto__ = g8.bind(g8);
      ah.toString = ak.toString.bind(ak);
      a9[aj] = ah;
    }
  });
g9();
var gb = {};
function gg() {
  var yz = a5,
    a6 = {
      rXCgU: ".json",
      ZMKWq: function (a7, a8) {
        return a7 * a8;
      },
      qblvw: "init versions",
    };
  if (gb["v" + pF]) {
    (px = gb["v" + pF]).colors.every((a7) => a7 === px.colors[0]) &&
      (px.colors = gb.v4.colors);
    px.animearray.forEach(function (a7, a8) {
      var yA = yz;
      a7.soundA = a7.name + "_a";
      a7.soundB = a7.uniqsnd ? a7.name + "_a" : a7.name + "_b";
      a7.anime = a7.name + ".png";
      a7.animeData = a7.name + a6.rXCgU;
    });
    px.bonusarray = px.bonusarray || [];
    px.recmaxloop = Math.round(180 / (px.looptime / 1000));
    px.recminloop = Math.round(20 / (px.looptime / 1000));
    px.recmintime = Math.round(a6.ZMKWq(px.recminloop, px.looptime / 1000));
    px.recminloop = iQ ? 0 : px.recminloop;
  } else
    kB({
      error: a6.qblvw,
      action: "kill",
    });
}
gb.v1 = {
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
gb.v2 = {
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
gb.v3 = {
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
gb.v4 = {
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
gb.v5 = {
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
gb.v6 = {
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
gb.v7 = {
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
gb.v8 = {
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
gb.v9 = {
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
function gh() {}
var gj = false;
function gq(a6) {
  var yC = yB,
    a7 = {
      HVEwP: function (a8) {
        return a8();
      },
    };
  !gj &&
    ((gj = true),
    a6(),
    setTimeout(function () {
      gj = false;
    }, 0.25));
}
function gv(a6) {
  var yD = yB,
    a7 = {
      jnmqv: "function",
      lXXBr: function (a8) {
        return a8();
      },
    };
  hz(a6) && a7.jnmqv === (typeof a6).toLowerCase() && a6();
}
function gw() {
  var yE = yB,
    a6 = {
      eLMwk: function (a7, a8) {
        return a7 !== a8;
      },
    };
  try {
    return a6.eLMwk(window, window.top);
  } catch (a7) {
    return true;
  }
}
function gx(a6, a7) {
  var yF = yB;
  j7 &&
    (hz(window.top) && hz(window.top.appEvent)
      ? window.top.appEvent(a6, a7)
      : setTimeout(function () {
          gx(a6, a7);
        }, 200));
}
var gy = {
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
function gz(a6, a7) {
  var a8 = [];
  for (var a9 of a6) gB(a8, a9, a7) || a8.push(a9);
  return a8;
}
function gA(a6, a7, a8) {
  var yG = yB,
    a9,
    ab = [];
  for (a9 of a6) gB(a7, a9, a8) || ab.push(a9);
  for (a9 of a7) gB(a6, a9, a8) || ab.push(a9);
  return ab;
}
function gB(a6, a7, a8) {
  for (
    var a9 = !hz(a8) || a8, ab = false, ag = 0, ah = a6.length;
    ag < ah;
    ag++
  )
    if (a9) {
      if (a6[ag] === a7) {
        ab = true;
        break;
      }
    } else {
      if (a6[ag].toLowerCase() === a7.toLowerCase()) {
        ab = true;
        break;
      }
    }
  return ab;
}
function gC(a6, a7) {
  var yH = yB,
    a8 = {
      MYfRJ: function (ag, ah) {
        return ag === ah;
      },
    };
  for (var a9 = 0, ab = a7.length; a9 < ab; a9++)
    if (a8.MYfRJ(a7[a9], a6)) {
      a7.splice(a9, 1);
      break;
    }
  return a7;
}
function gD(a6, a7, a8) {
  var yI = yB;
  for (var a9 = 0, ab = a8.length; a9 < ab; a9++)
    if (a8[a9][a7] === a6) return true;
  return false;
}
function gE(a6) {
  var yJ = yB;
  for (var a7 = 0, a8 = a6.length; a7 < a8; a7++) a6[a7] = 0 | a6[a7];
  return a6;
}
function gF(a6) {
  var yK = yB,
    a7 = {
      fGUAi: function (a8, a9) {
        return a8(a9);
      },
    };
  return 1 == jy ? gG(a6) : a6;
}
function gG(a6) {
  var yL = yB;
  const a7 = a6.lastIndexOf(".");
  if (a7 > 0) return a6.substring(0, a7) + "-ld" + a6.substring(a7);
  return a6 + "-ld";
}
function gH(a6) {
  var yM = yB,
    a7 = hy(a6) ? (iD ? "" : "index.html") : a6;
  window.location.href = a7;
}
function gI() {
  var yN = yB;
  iD ? window.top.location.reload() : iR ? gJ(true) : window.location.reload();
}
function gJ(a6) {
  var yO = yB;
  window.location.href = "index.html" + (a6 ? "?skipintro=1" : "");
}
function gK(a6, a7) {
  var yP = yB,
    a8 = {
      omMqO: function (ag, ah) {
        return ag(ah);
      },
    },
    a9 = j7 ? window.top : window,
    ab = hy(a7) ? "_blank" : a7;
  ab = j0 && j9 ? "_self" : ab;
  window.electron
    ? electron.ipc.openURL(a6)
    : window.cordova
      ? cordova.InAppBrowser.open(a6, "_system", "hidden=yes,location=no")
      : a9.open(a6, ab);
}
function gL(a6) {
  var yQ = yB,
    a7 = iM + "url/" + a6;
  a7 = a7;
  window.cordova &&
    (a7 =
      {
        facebook: "https://www.facebook.com/incredibox",
        twitter: "https://twitter.com/incredibox_",
        instagram: "https://www.instagram.com/incredibox.official/",
        youtube: "https://www.youtube.com/incredibox",
      }[a6] || a7);
  gK(a7);
}
function gM(a6, a7, a8, a9) {
  var yR = yB,
    ab = {
      QJOXw: ",left=",
    },
    ag = a9 ? screen.height / 2 - a8 / 2 : 0,
    ah = a9 ? screen.width / 2 - a7 / 2 : 0;
  window.open(
    a6,
    "",
    "menubar=no,toolbar=no,resizable=yes,scrollbars=yes,width=" +
      a7 +
      ",height=" +
      a8 +
      ",top=" +
      ag +
      ab.QJOXw +
      ah,
  );
}
function gN(a6) {
  var yS = yB,
    a7 = {};
  window.location.href.replace(
    /[?&]+([^=&]+)=([^&]*)/gi,
    function (a9, ab, ag) {
      a7[ab] = ag;
    },
  );
  var a8 = null;
  return (a6 in a7 && (a8 = a7[a6]), a8);
}
function gO() {
  var yT = yB;
  return -1 != window.location.href.indexOf("app.html")
    ? "app.html?v=" + gP("v")
    : "index.html";
}
function gP(a6) {
  var yU = yB;
  return new URL(window.location.href).searchParams.get(a6);
}
function gQ(a6) {
  var yV = yB,
    a7 = {
      ONzfs: function (ag, ah) {
        return ag / ah;
      },
      gxhNF: function (ag, ah) {
        return ag % ah;
      },
      HZQEH: function (ag, ah) {
        return ag + ah;
      },
    },
    a8 = parseInt(a7.ONzfs(a6, 1000) % 60),
    a9 = parseInt(a7.gxhNF(a6 / 60000, 60)),
    ab = parseInt((a6 / 3600000) % 24);
  return (
    (ab = ab < 10 ? "0" + ab : ab),
    a7.HZQEH((a9 = a9 < 10 ? "0" + a9 : a9), ":") +
      (a8 = a8 < 10 ? "0" + a8 : a8)
  );
}
function gR() {
  var yW = yB;
  return new Date().getTime();
}
function gS(a6) {
  var yX = yB,
    a7 = a6,
    a8 = gT();
  const a9 = new Date(a7),
    ab = gU(new Date(a8).getTime() - a9.getTime());
  return false === ab ? t2(a7) : ab;
}
function gT() {
  var yY = yB,
    a6 = {
      vyQiZ: function (a8, a9) {
        return a8(a9);
      },
    };
  const a7 = new Date();
  return (
    a7.getUTCFullYear() +
    "-" +
    String(a7.getUTCMonth() + 1).padStart(2, "0") +
    "-" +
    String(a7.getUTCDate()).padStart(2, "0") +
    " " +
    String(a7.getUTCHours()).padStart(2, "0") +
    ":" +
    String(a7.getUTCMinutes()).padStart(2, "0") +
    ":" +
    String(a7.getUTCSeconds()).padStart(2, "0")
  );
}
function gU(a6) {
  var yZ = yB,
    a7 = {
      GWvNz: function (aw, ax) {
        return aw / ax;
      },
      xkwvr: "txt.time.tMin.one",
      AkaAH: function (aw, ax) {
        return aw(ax);
      },
      VePFz: "txt.time.tHou.one",
      sISxL: "txt.time.tHou.other",
      GLjqK: "txt.time.tDay.one",
    },
    a8 = (a6 / 1000).toFixed(1),
    a9 = (a6 / 60000).toFixed(1),
    ab = (a6 / 3600000).toFixed(1),
    ag = a7.GWvNz(a6, 86400000).toFixed(1),
    ah = "";
  if (a8 < 60) {
    var aj = Math.round(a8);
    ah =
      aj.toString() +
      " " +
      (aj < 2 && hz(lN("txt.time.tSec.one"))
        ? lN("txt.time.tSec.one")
        : lN("txt.time.tSec.other"));
  } else {
    if (a9 < 60) {
      var ak = Math.round(a9);
      ah =
        ak.toString() +
        " " +
        (ak < 2 && hz(lN("txt.time.tMin.one"))
          ? lN(a7.xkwvr)
          : lN("txt.time.tMin.other"));
    } else {
      if (ab < 23) {
        var aq = Math.round(ab);
        ah =
          aq.toString() +
          " " +
          (aq < 2 && hz(lN(a7.VePFz)) ? lN("txt.time.tHou.one") : lN(a7.sISxL));
      } else {
        if (!(ag < 10)) return false;
        var av = Math.round(ag);
        ah =
          av.toString() +
          " " +
          (av < 2 && hz(lN(a7.GLjqK))
            ? lN("txt.time.tDay.one")
            : lN("txt.time.tDay.other"));
      }
    }
  }
  return lN("txt.ago").split("%{date_time}").join(ah);
}
function gV() {
  var z0 = yB,
    a6 = {
      Jsvxk: function (ak, aq) {
        return ak < aq;
      },
      Sizvf: function (ak, aq) {
        return ak(aq);
      },
      xNipw: function (ak, aq) {
        return ak + aq;
      },
    },
    a7 = new Date(),
    a8 = a7.getDate(),
    a9 = a7.getMonth() + 1,
    ab = a7.getFullYear(),
    ag = a7.getHours(),
    ah = a7.getMinutes(),
    aj = a7.getSeconds();
  return (
    (a8 = String(a6.Jsvxk(a8, 10) ? "0" + a8 : a8)),
    (a9 = String(a9 < 10 ? "0" + a9 : a9)),
    (ag = ag < 10 ? (ag = String("0" + ag)) : String(ag)),
    (ah = ah < 10 ? (ah = String("0" + ah)) : String(ah)),
    (aj = aj < 10 ? (aj = String("0" + aj)) : String(aj)),
    String(
      a6.xNipw(a6.xNipw(ab + "-" + a9 + "-" + a8, " ") + ag + ":", ah) +
        ":" +
        aj,
    )
  );
}
function gW(a6) {
  var z1 = yB;
  const a7 = new Date(1000 * a6);
  return (
    a7.getFullYear() +
    "-" +
    String(a7.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(a7.getDate()).padStart(2, "0")
  );
}
function gX(a6) {
  var z2 = yB;
  const a7 = JSON.stringify(a6);
  return new TextEncoder().encode(a7).length;
}
function gY(a6) {
  var z3 = yB,
    a7 = {
      BHjcK: function (ab, ag) {
        return ab + ag;
      },
    };
  if (0 === a6) return "0 octet";
  const a8 = Math.floor(Math.log(a6) / Math.log(1024)),
    a9 = a6 / Math.pow(1024, a8);
  return a7.BHjcK(Math.ceil(a9), " ") + ["o", "Ko", "Mo", "Go", "To"][a8];
}
function gZ(a6) {
  var z4 = yB;
  if (hy(a6)) return null;
  var a7 = a6.split("\t").join("").split("\n").join("");
  return JSON.parse(a7);
}
function h0(a6) {
  var z5 = yB;
  return hy(a6) ? null : JSON.stringify(a6);
}
function h1(a6) {
  try {
    return (JSON.parse(a6), true);
  } catch (a7) {
    return false;
  }
}
function h2(a6) {
  var z6 = yB;
  const a7 = ["o", "Ko", "Mo", "Go", "To"];
  let a8 = 0;
  for (; a6 >= 1024 && a8 < a7.length - 1;) {
    a6 /= 1024;
    a8++;
  }
  return a6.toFixed(1) + " " + a7[a8];
}
function h3(a6) {
  var z7 = yB,
    a7 = {
      NNMur: "image/jpeg",
      gUlOv: "video/mp4",
    };
  return (
    {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: a7.NNMur,
      gif: "image/gif",
      mp3: "audio/mpeg",
      ogg: "audio/ogg",
      mp4: a7.gUlOv,
      webm: "video/webm",
      svg: "image/svg+xml",
      json: "application/json",
      js: "application/javascript",
    }[a6.toLowerCase().split(".").pop()] || "application/octet-stream"
  );
}
function h4(a6) {
  var z8 = yB;
  const a7 = new TextEncoder().encode(a6),
    a8 = Array.from(a7, (a9) => String.fromCharCode(a9)).join("");
  return btoa(a8);
}
function h5(a6) {
  var z9 = yB;
  const a7 = atob(a6),
    a8 = Uint8Array.from(a7, (a9) => a9.charCodeAt(0));
  return new TextDecoder().decode(a8);
}
String.prototype.replaceAt = function (a6, a7) {
  var zb = yB;
  return this.substr(0, a6) + a7 + this.substr(a6 + a7.length);
};
function h6(a6) {
  var zg = yB;
  return Math.round(Math.random() * a6);
}
function h7(a6, a7) {
  var zh = yB;
  return (
    (a6 = Math.ceil(a6)),
    (a7 = Math.floor(a7)),
    Math.floor(Math.random() * (a7 - a6 + 1)) + a6
  );
}
function h8(a6, a7) {
  a7 = hy(a7) ? 2 : a7;
  var a8 = Math.pow(10, a7);
  return Math.round(a6 * a8) / a8;
}
function h9(a6) {
  var zj = yB;
  if (a6) {
    var a7 = a6.toString(),
      a8 = a7.indexOf(".");
    return a7.replace(/\d(?=(?:\d{3})+(?:\.|$))/g, function (a9, ab) {
      return a8 < 0 || ab < a8 ? a9 + " " : a9;
    });
  }
  return 0;
}
function hb(a6) {
  var zk = yB;
  return hy(a6)
    ? ""
    : (a6 = (a6 = (a6 = (a6 = a6.split("\t").join("")).split("\n").join(""))
        .split("\r")
        .join("")).replace(/^\s+|\s+$|\s+(?=\s)/g, ""));
}
function hg(a6, a7) {
  var zq = yB;
  return (a6 = (a6 = a6.replace(a7, "-")).replace(/-+/g, "-"));
}
function hh(a6) {
  var zv = yB;
  return (a6 = (a6 = hb((a6 = hk(a6)))).replace(gy.max3letters, ""));
}
function hj(a6) {
  var zw = yB;
  return a6
    .toString()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/&/g, "-and-")
    .replace(/[^\w\-]+/g, "")
    .replace(/\-\-+/g, "-")
    .replace(/^-+/, "");
}
function hk(a6) {
  var zx = yB;
  return (a6 = a6.toLowerCase()).charAt(0).toUpperCase() + a6.slice(1);
}
function hq(a6) {
  var zz = yB,
    a7 = {
      BXted: function (ab, ag) {
        return ab + ag;
      },
      xEWmO: function (ab) {
        return ab();
      },
    },
    a8 = a6 || "";
  function a9() {
    var zy = a5;
    return Math.floor(65536 * (1 + Math.random()))
      .toString(16)
      .substring(1);
  }
  return a7.BXted(a9() + a8, a9()) + a8 + a9() + a8 + a9() + a8 + a9();
}
function hv() {
  var zB = yB,
    a6 = {
      RiDlb: function (a8, a9) {
        return a8 + a9;
      },
      EUkzY: function (a8, a9) {
        return a8 + a9;
      },
      AEZzV: function (a8) {
        return a8();
      },
    };
  function a7() {
    var zA = a5;
    return Math.floor(65536 * (1 + Math.random())).toString(16);
  }
  return a6.RiDlb(a6.EUkzY(a7(), a7()) + a7(), a7()) + a7() + a7();
}
function hw() {
  var a6 = {
    ongOT: function (a8, a9) {
      return a8 + a9;
    },
  };
  function a7() {
    var zC = a5;
    return Math.floor(65536 * (1 + Math.random())).toString(16);
  }
  return a6.ongOT(a7() + a7() + a7(), a7());
}
function hx() {
  var zD = yB;
  let a6 = "abcdefghijklmnopqrstuvwxyz",
    a7 = "";
  for (let a8 = 0; a8 < 10; a8++) {
    let a9 = Math.floor(26 * Math.random());
    a7 += a6.charAt(a9);
  }
  return a7;
}
function hy(a6) {
  var zE = yB;
  return null == a6 || "undefined" === a6;
}
function hz(a6) {
  return null != a6 && "undefined" !== a6;
}
function hA(a6) {
  var zF = yB,
    a7 = document.createElement("textarea");
  a7.value = a6;
  a7.setAttribute("readonly", "");
  a7.style = {
    position: "absolute",
    visibility: "hidden",
    pointerEvents: "none",
  };
  document.body.appendChild(a7);
  a7.select();
  document.execCommand("copy");
  document.body.removeChild(a7);
}
function hB(a6) {
  var zG = yB;
  getComputedStyle(a6);
  a6.offsetHeight;
  a6.style.animation = "none";
  a6.style.transition = "none";
  a6.offsetHeight;
  a6.style.animation = "";
  a6.style.transition = "";
}
function hC() {
  var zH = yB,
    a6 = {
      oteCh: "transitionend",
    },
    a7,
    a8 = document.createElement("div"),
    a9 = {
      transition: "transitionend",
      OTransition: "oTransitionEnd",
      MozTransition: a6.oteCh,
      WebkitTransition: "webkitTransitionEnd",
    };
  for (a7 in a9)
    if (a9.hasOwnProperty(a7) && undefined !== a8.style[a7]) return a9[a7];
  return null;
}
function hD() {
  var zI = yB,
    a6 = {
      HtygF: "webkitAnimationEnd",
    };
  const a7 = document.createElement("div"),
    a8 = {
      animation: "animationend",
      OAnimation: "oanimationend",
      MozAnimation: "animationend",
      WebkitAnimation: a6.HtygF,
    };
  for (const a9 in a8)
    if (a8.hasOwnProperty(a9) && undefined !== a7.style[a9]) return a8[a9];
  return null;
}
function hE(a6, a7, a8, a9, ab) {
  ab = !!hz(ab) && ab;
  a6.off(iE).addClass(a7).on(
    iE,
    {
      div: a6,
      prop: a8,
      func: a9,
      log: ab,
    },
    hG,
  );
}
function hF(a6, a7, a8, a9, ab) {
  var zJ = yB;
  ab = !!hz(ab) && ab;
  a6.off(iE).removeClass(a7).on(
    iE,
    {
      div: a6,
      prop: a8,
      func: a9,
      log: ab,
    },
    hG,
  );
}
function hG(a6) {
  var zK = yB,
    a7 = {
      ERZfd: function (a8, a9) {
        return a8(a9);
      },
    };
  hz(a6.data) &&
    hz(a6.data.func) &&
    a6.originalEvent.propertyName.replace("-webkit-", "") == a6.data.prop &&
    a6.data.div.attr("id") == a6.target.id &&
    (hz(a6.data.log), a6.data.div.off(iE), a6.data.func());
}
function hH(a6) {
  var zL = yB;
  hz(a6) && a6.stopPropagation();
}
var hI,
  hJ,
  hK,
  hL,
  hM,
  hN,
  hO,
  hP,
  hQ,
  hR,
  hS,
  hT,
  hU,
  hV,
  hW,
  hX,
  hY,
  hZ,
  i0,
  i1,
  i2,
  i3,
  i4,
  i5,
  i6,
  i7,
  i8,
  i9,
  ib,
  ig,
  ih,
  ij,
  ik,
  iq,
  iv,
  iw,
  ix,
  iy = {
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
  iz = false;
function iA() {
  var zM = yB,
    a6 = document.body.clientWidth,
    a7 = document.body.clientHeight;
  return (
    a7 > a6 &&
      ((a6 = document.body.clientHeight), (a7 = document.body.clientWidth)),
    {
      w: a6,
      h: a7,
    }
  );
}
function iB() {
  var zN = yB,
    a6 = {
      ZFRHJ: function (aK, aL) {
        return aK * aL;
      },
      zAfSa: function (aK, aL) {
        return aK > aL;
      },
      yKdsI: function (aK, aL) {
        return aK / aL;
      },
      rWiFT: function (aK, aL) {
        return aK - aL;
      },
      nKYlq: function (aK, aL) {
        return aK * aL;
      },
      vfCKH: function (aK, aL) {
        return aK * aL;
      },
      nVaNw: function (aK, aL) {
        return aK * aL;
      },
      WwbqY: "#box-top",
      nWrdU: "#box-video",
      zrQwH: "#box-picto .pictoline.bot",
    };
  if (p2) {
    hZ = iy.polo.sprWidth * jy;
    i0 = iy.polo.sprHeight * jy;
    i1 = iy.polo.sprAnimW * jy;
    i2 = iy.polo.sprAnimH * jy;
    i3 = iy.polo.sprEyesW * jy;
    i4 = iy.polo.sprEyesH * jy;
    i5 = iy.polo.sprEyesX * jy;
    i6 = iy.polo.sprEyesY * jy;
    i7 = iy.polo.sprEyelidX * jy;
    i8 = iy.polo.sprEyelid1Y * jy;
    i9 = iy.polo.sprEyelid2Y * jy;
    ib = iy.polo.sprEyelid3Y * jy;
    ig = iy.polo.sprEyelid4Y * jy;
    ih = iy.polo.sprPupY * jy;
    ij = iy.polo.sprPupW * jy;
    var a7,
      a8,
      a9,
      ab,
      ag,
      ah,
      aj,
      ak,
      aq,
      av,
      aw,
      ax,
      ay = document.querySelector("#game"),
      az = document.querySelector(a6.WwbqY),
      aA = document.querySelector("#box-stage"),
      aB = aA.querySelector("#cnv-stage"),
      aC = aA.querySelector("#box-polo"),
      aD = document.querySelector("#box-loader-polo"),
      aE = document.querySelector(a6.nWrdU),
      aF = document.querySelector("#box-picto"),
      aG = document.querySelector("#box-picto .pictoline.top"),
      aH =
        (document.querySelector(a6.zrQwH),
        document.querySelectorAll("#box-picto .picto")),
      aI = aE.querySelectorAll(".video"),
      aJ = iy.video.baseW / iy.video.baseH;
    window.onresize = function () {
      var zO = zN;
      ak = iy.canvas.baseW / iy.canvas.baseH;
      aq = 6.8;
      av = pD ? 15 : iy.canvas.marge;
      aw = 8;
      ax = 72;
      ay.clientWidth == document.body.clientWidth &&
        ay.clientHeight == document.body.clientHeight &&
        ((ak = 1300 / iy.canvas.baseH),
        (aq = 6.3),
        (av = 25),
        (ax = jx ? 65 : 75),
        (aw = 7));
      aI &&
        (ay.clientWidth / ay.clientHeight < 1.6
          ? ((iz = false),
            (aj = aA.clientHeight),
            document.body.classList.contains("bottomSlide") &&
              document.body.classList.remove("bottomSlide"))
          : ((iz = !pD),
            (aj = ay.clientHeight - az.clientHeight - az.clientHeight / 2)),
        (a9 = (ab = aj) * aJ) < ay.clientWidth &&
          ((a9 = Math.ceil(ay.clientWidth)), (ab = Math.ceil(a9 / aJ))),
        (ag = Math.round((a9 - aE.clientWidth) / 2)),
        (ah = Math.round((ab - aj) / 2)),
        aI.forEach((aK) => {
          var zP = zO;
          aK.style.width = a9 + "px";
          aK.style.height = ab + "px";
          aK.style.transform = "translate(" + -ag + "px, " + -ah + "px)";
        }));
      aB &&
        ((a8 = aA.clientHeight),
        (a7 =
          (a7 = a6.zAfSa((a7 = a8 * ak), iy.canvas.baseW)
            ? iy.canvas.baseW
            : a7) > aA.clientWidth
            ? aA.clientWidth
            : a7),
        iD &&
          a7 > iy.canvas.baseW &&
          ((a7 = iy.canvas.baseW), (a8 = a6.yKdsI(a7, ak))),
        (aB.style.width = a7 + "px"),
        (aB.style.height = a8 + "px"),
        (aB.width = aB.clientWidth * 2),
        (aB.height = aB.clientHeight * 2),
        (ik = aB.getBoundingClientRect()),
        (aC.style.width = a7 + "px"),
        (aC.style.height = a8 + "px"),
        (aD.style.width = a7 + "px"),
        aH.forEach((aK) => {
          var zQ = zO;
          aK.style.width = a6.ZFRHJ(ax, iq) + "px";
          aK.style.height = aK.style.width;
          aK.style.margin = aw * iq + "px";
        }),
        a6.zAfSa(lP?.["length"], 10) &&
          (aF.style.width =
            aG.clientWidth +
            a6.ZFRHJ((ax * iq + 2 * aw * iq) / 2, lP.length % 2 == 1 ? -1 : 1) +
            "px"),
        (iv = ik.width / aq),
        (poloBlocGapX = av / 2),
        (ix = a6.rWiFT(ik.width - iv, poloBlocGapX) / (pQ - 1)),
        (iq = iv / iy.polo.sprWidth),
        (iw = (iv - ix) * 2),
        (hJ = ik.height * 2),
        (hI = a6.nKYlq(
          ik.height - (iy.polo.maxTopY - iy.polo.minTopY) * iq,
          2,
        )),
        (hK = iy.polo.maxRandomY * 2),
        (hL = iy.polo.maxBounceY * 2),
        (hM = iy.polo.sprWidth * iq * 2),
        (hN = iy.polo.sprHeight * iq * 2),
        (hO = iy.polo.sprEyesW * iq * 2),
        (hP = iy.polo.sprEyesH * iq * 2),
        (hS = iy.polo.eyesTopY * iq * 2),
        (hQ = iy.polo.sprAnimW * iq * 2),
        (hR = a6.vfCKH(iy.polo.sprAnimH, iq) * 2),
        (hT = iy.polo.sprPupW * iq * 2),
        (hU = a6.nVaNw(a6.nVaNw(iy.polo.pup1X, iq), 2)),
        (hV = iy.polo.pup1Y * iq * 2),
        (hW = a6.nVaNw(iy.polo.pup2X, iq) * 2),
        (hX = iy.polo.pup2Y * iq * 2),
        (hY = iy.polo.maxPupMove * iq * 2));
      q8 &&
        q8.length &&
        q8.forEach((aK) => {
          var zR = zO;
          aK.resize();
          pN && aK.draw();
        });
    };
    window.onresize();
  }
}
var iC,
  iD,
  iE,
  iF,
  iG,
  iH,
  iI = gP("mute") || false,
  iJ = gP("game") || false,
  iK = gP("bonus") || false,
  iL = {
    store: "playstore",
    platform: "mobile",
    os: "and",
    osMinimum: 24,
    storeURL:
      "https://play.google.com/store/apps/details?id=com.sofarsogood.incredibox",
    version: "1.0.0",
    htmlExt: "html",
  },
  iM = "https://www.incredibox.com/",
  iN = "",
  iP = gP("v"),
  iQ = iP && /[a-zA-Z]/.test(iP) && /[0-9]/.test(iP),
  iR = iP && (iQ || parseInt(iP) > 1000),
  iS = {},
  iT = {},
  iU = false,
  iV = "",
  iW = "",
  iX = true,
  iY = true,
  iZ = true,
  j0 = false,
  j1 = false,
  j2 = false,
  j3 = jK(),
  j4 = jJ(),
  j5 = false,
  j6 = window.cordova || false,
  j7 = gw(),
  j8 = {},
  j9 = false,
  jb = false,
  jg = false,
  jh = false,
  jj = false,
  jk = false,
  jq = false,
  jv = false,
  jw = false,
  jx = false,
  jy = 1;
window.devicePixelRatio = window.devicePixelRatio || 1;
async function jA() {
  var zS = yB,
    a6 = {
      srhIp: "app.html",
      jqqNZ: function (a9) {
        return a9();
      },
      ocXTJ: "afs",
      pOtyx: function (a9, ab) {
        return a9(ab);
      },
      wloQz: "mod",
      VOZWt: "featureLocked",
      wcgFz: "pause",
    };
  p2 =
    window.location.href.includes(a6.srhIp) ||
    window.location.href.includes("app.php") ||
    "1" == gP("afs");
  iC = iL.htmlExt;
  iD = "browser" == iL.platform;
  iN = "";
  j0 = jG();
  j1 = !!hz(gP(a6.ocXTJ));
  j2 = (iD || j0) && !j1 && !iQ;
  iU = k0();
  iS = k8(true);
  !p2 && k6();
  iT = k4();
  jj = /android/i.test(iS.osName);
  jh = /windows/i.test(iS.osName);
  jg = /mac os/i.test(iS.osName);
  j9 = /ios/i.test(iS.osName);
  jb =
    !(!window.device || !window.device.isiOSAppOnMac) &&
    window.device.isiOSAppOnMac;
  if (
    (iG =
      window.device && window.device.version
        ? window.device.version
        : !(!iS || !iS.osVersion) && iS.osVersion)
  ) {
    var a7 = iG.split(".");
    iH = Number(String(a7[0]) + String(a7[1])[0]);
  }
  jk = j9 && /ipod/i.test(iS.deviceModel);
  jq = j9 && /iphone/i.test(iS.deviceModel);
  jv = j9 && /ipad/i.test(iS.deviceModel);
  jw = j9 && /ipadpro/i.test(iS.deviceModel);
  isRetina = jI();
  j5 = jH();
  jx = j9 && jE();
  j8 = jW();
  iE = hC();
  iF = hD();
  window.cordova;
  window.electron;
  var a8 = window.cordova ? document : window;
  a8.addEventListener("online", jY, false);
  a8.addEventListener("offline", jZ, false);
  document.body.classList.remove("black");
  window.electron &&
    (document.body.classList.add("electron"),
    window.showDirectoryPicker && document.body.classList.add("dirpicker"));
  p2 ||
    window.electron ||
    document.getElementById("fade-all").classList.add("white");
  p2 &&
    (document.body.classList.add("v" + pF),
    document.body.classList.add("darkback"));
  iR && document.body.classList.add(a6.wloQz);
  iQ && document.body.classList.add("modbox");
  !iD || j0 || j1 || document.body.classList.add("appBrowser");
  j0 && document.body.classList.add("appBrowserDemo");
  j1 && document.body.classList.add("afs");
  j2 && document.body.classList.add(a6.VOZWt);
  jx && document.body.classList.add("hasHBI");
  pD && document.body.classList.add("miniPlayer");
  window.cordova &&
    jj &&
    document.addEventListener(
      "backbutton",
      function (a9) {
        var zT = zS;
        a9.preventDefault();
        pb();
      },
      false,
    );
  window.cordova &&
    p2 &&
    !jb &&
    !window.electron &&
    (document.addEventListener(a6.wcgFz, sK, false),
    document.addEventListener("resume", sL, false));
  window.cordova &&
    p2 &&
    jj &&
    (window.addEventListener("native.keyboardshow", l7),
    window.addEventListener("native.keyboardhide", l8));
  p2 && !window.cordova && window.electron;
  kb();
}
function jB() {
  var zU = yB,
    a6 = {
      TQLPs: "param-hdef",
      toMPH: function (a7, a8) {
        return a7 != a8;
      },
      cGHWP: "mp4",
      umPAb: "param-hdef-was-true",
      ADrco: function (a7) {
        return a7();
      },
    };
  jy = iD
    ? 1
    : null == nQ.getItem(a6.TQLPs)
      ? document.body.clientWidth >= 1024 && document.body.clientHeight >= 768
        ? 2
        : 1
      : "on" == nQ.getItem("param-hdef")
        ? 2
        : 1;
  iR &&
    px &&
    (a6.toMPH(2, jy) || px.format.includes("hd")
      ? 1 != jy || px.format.includes("ld") || (jy = 2)
      : (jy = 1),
    (px.format.includes("hd") && px.format.includes("ld")) || nb());
  px.format.includes(a6.cGHWP) &&
    !iZ &&
    !px.format.includes("webm") &&
    px.format.includes("ld") &&
    ((jy = 1), nb());
  if (j9 && px) {
    if (!iR && nQ.getItem(a6.umPAb) && px.format.includes("hd")) {
      nQ.removeItem("param-hdef-was-true");
      jy = 2;
    } else
      !iQ &&
        iR &&
        px.format.includes("ld") &&
        (2 == jy && nQ.setItem("param-hdef-was-true", 1), (jy = 1), nb());
  }
  1 == jy ? n8() : n7();
}
function jC() {
  var zV = yB,
    a6 = {
      KdCfG: "webm",
    };
  iV = px.format.includes("mp3")
    ? "mp3"
    : px.format.includes("ogg")
      ? "ogg"
      : "";
  iW = px.format.includes("mp4")
    ? "mp4"
    : px.format.includes("webm")
      ? a6.KdCfG
      : "";
}
async function jD() {
  var zW = yB,
    a6;
  if (null == localStorage.getItem("media_supported")) {
    const a7 = document.createElement("audio");
    document.createElement("video");
    iX = !!a7.canPlayType("audio/mpeg");
    iY = !!a7.canPlayType("audio/ogg");
    iZ = await jN(2000, 800, 5000000, 'video/mp4; codecs="avc1.4D401F"');
    a6 = {
      isMP3playable: iX,
      isOGGplayable: iY,
      isBIGMP4playable: iZ,
    };
    localStorage.setItem("media_supported", JSON.stringify(a6));
  } else {
    a6 = JSON.parse(localStorage.getItem("media_supported"));
    iX = a6.isMP3playable;
    iY = a6.isOGGplayable;
    iZ = a6.isBIGMP4playable;
  }
}
function jE() {
  var zX = yB;
  if (window.cordova) {
    var a6 = getComputedStyle(document.documentElement).getPropertyValue(
      "--sab",
    );
    if (a6 && "" != a6 && parseInt(a6) > 0) return true;
  }
  return false;
}
function jF() {
  var zY = yB,
    a6 = {
      SnAXq: function (ag, ah) {
        return ag !== ah;
      },
      zyNOp: "crKDI",
      fGuRt: function (ag, ah) {
        return ag != ah;
      },
    },
    a7 = [];
  a7.push(iS.uuid);
  var a8 = nQ.getAllItem();
  for (var a9 in a8) {
    if (a6.SnAXq("Nzegr", a6.zyNOp)) {
      -1 != a9.indexOf("uuid-") &&
        ("" != a9.replace("uuid-", "")
          ? a7.push(a9.replace("uuid-", ""))
          : nQ.removeItem(a9));
      if (a6.fGuRt(-1, a9.indexOf("mix-"))) {
        var ab = JSON.parse(nQ.getItem(a9));
        ab.uuid && a7.push(ab.uuid);
      }
    } else {
      a8.preventDefault();
      a9("privacy");
    }
  }
  return gz(a7, false).slice(0, 20);
}
function jG() {
  var zZ = yB;
  return (
    !(!window.navigator || true !== window.navigator.standalone) ||
    !!window.matchMedia("(display-mode: standalone)").matches
  );
}
function jH() {
  if (window.electron) return false;
  if (jb) return false;
  if (jv) return false;
  var a6 = iA();
  return !!(jk || jq || (a6.h <= 500 && a6.w <= 1000));
}
function jI() {
  var A0 = yB;
  if (window.matchMedia) {
    var a6 = window.matchMedia(
      "only screen and (min--moz-device-pixel-ratio: 1.3), only screen and (-o-min-device-pixel-ratio: 2.6/2), only screen and (-webkit-min-device-pixel-ratio: 1.3), only screen  and (min-device-pixel-ratio: 1.3), only screen and (min-resolution: 1.3dppx)",
    );
    return (a6 && a6.matches) || window.devicePixelRatio > 1;
  }
  return false;
}
function jJ() {
  var A1 = yB,
    a6 = false;
  try {
    document.createEvent("TouchEvent");
    a6 = true;
  } catch (a7) {}
  return (
    (window.hasOwnProperty("ontouchstart") ||
      navigator.maxTouchPoints > 0 ||
      navigator.msMaxTouchPoints > 0) &&
      (a6 = true),
    window.matchMedia("(pointer: coarse)").matches && (a6 = true),
    a6
  );
}
function jK() {
  var A2 = yB;
  return (
    window.matchMedia("(hover: hover)").matches &&
    window.matchMedia("(pointer: fine)").matches
  );
}
function jL() {
  return {
    build: iL,
    machine: iS,
    user: iT,
  };
}
function jM(a6) {
  var A3 = yB,
    a7 = {
      BVXup: function (a9, ab) {
        return a9 + ab;
      },
    };
  a6 = a6 || "mp3";
  var a8 = document.createElement("audio");
  return !(
    !a8.canPlayType ||
    !a8.canPlayType(a7.BVXup("audio/" + a6, ";")).replace(/no/, "")
  );
}
async function jN(a6, a7, a8, a9) {
  var A4 = yB;
  if (!("mediaCapabilities" in navigator)) return true;
  const ab = {
    type: "file",
    video: {
      width: a6,
      height: a7,
      bitrate: a8,
      framerate: 30,
      contentType: a9,
    },
  };
  try {
    const ag = await navigator.mediaCapabilities.decodingInfo(ab);
    return ag.supported && ag.smooth;
  } catch (ah) {
    return false;
  }
}
async function jO(a6) {
  var A5 = yB,
    a7 = {
      XLaUe: function (a8, a9) {
        return a8(a9);
      },
      xjLfw: function (a8, a9, ab) {
        return a8(a9, ab);
      },
      VseLM: "HEAD",
    };
  try {
    return (
      await fetch(a6, {
        method: a7.VseLM,
      })
    ).ok;
  } catch (a9) {
    return false;
  }
}
function jP(a6, a7, a8 = "") {
  var A6 = yB;
  const a9 = a8 ? a7 + '; codecs="' + a8 + '"' : a7;
  return !!document.createElement(a6).canPlayType(a9);
}
async function jQ(a6, a7) {
  var A7 = yB,
    a8 = {
      dqYGN: "app.json",
      vsOQq: "audio/ogg",
      KJyMh: function (ab, ag) {
        return ab && ag;
      },
    };
  const a9 = [
    {
      ext: "mp3",
      mime: "audio/mpeg",
    },
    {
      ext: "ogg",
      mime: a8.vsOQq,
      codecs: "vorbis",
    },
  ];
  for (const { ext: ab, mime: ag, codecs: ah } of a9) {
    {
      const aj = "" + a6 + ab + "/" + a7 + "." + ab,
        ak = await jO(aj),
        aq = jP("audio", ag, ah);
      if (a8.KJyMh(ak, aq)) return ab;
    }
  }
  return null;
}
function jR(a6) {
  var A8 = yB,
    a7 = {
      cCDNW: "video",
    };
  return new Promise((a8, a9) => {
    var A9 = A8,
      ab = {
        pSnWn: function (ak, aq) {
          return ak(aq);
        },
        nMOkU: function (ak) {
          return ak();
        },
      };
    const ag = document.createElement(a7.cCDNW);
    ag.preload = "metadata";
    ag.src = a6;
    const ah = setTimeout(() => {
      var Ab = A9;
      aj();
      a9(new Error("Timeout lors du test vidéo"));
    }, 500);
    function aj() {
      var Ag = A9;
      clearTimeout(ah);
      ag.removeAttribute("src");
      ag.load();
      ag.remove();
    }
    ag.onloadeddata = () => {
      var Ah = A9;
      aj();
      a8(true);
    };
    ag.onerror = (ak) => {
      var Aj = A9;
      aj();
      a9(ak || new Error("Erreur de lecture vidéo"));
    };
  });
}
function jS() {
  var Ak = yB,
    a6 = window.hasOwnProperty("HTMLCanvasElement"),
    a7 = window.AudioContext || window.webkitAudioContext || false,
    a8 =
      window.requestAnimationFrame ||
      window.webkitRequestAnimationFrame ||
      false,
    a9 = "string" == typeof new XMLHttpRequest().responseType,
    ab = !hy(iE) && !hy(iF);
  return (
    (window.AudioContext = a7),
    (window.requestAnimationFrame = a8),
    a6
      ? a7
        ? a9
          ? ab
            ? a8
              ? "ok"
              : "RAF"
            : "CSS3"
          : "XHR"
        : "Audio API"
      : "Canvas"
  );
}
function jT() {
  var Aq = yB,
    a6 = {
      zWsOi: "top",
    };
  window.cordova &&
    "object" == typeof ScreenEdgesPlugin &&
    ScreenEdgesPlugin.setPreferredEdges(
      [a6.zWsOi, "bottom"],
      function () {},
      function (a7) {},
    );
}
function jU() {
  var Av = yB;
  window.cordova &&
    "object" == typeof ScreenEdgesPlugin &&
    ScreenEdgesPlugin.setPreferredEdges(
      [],
      function () {},
      function (a6) {},
    );
}
function jV() {
  var Aw = yB;
  return "function" == typeof window.Worker;
}
function jW(a6) {
  var Ax = yB,
    a7 = {
      vhbVr: "PointerEvent",
      rontG: "TouchEvent",
      WYpzR: "mouse",
      rfcOA: function (ag, ah) {
        return ag !== ah;
      },
      JNkUS: "mousemove",
    },
    a8 = window.hasOwnProperty(a7.vhbVr)
      ? "pointer"
      : window.hasOwnProperty(a7.rontG)
        ? "touch"
        : a7.WYpzR,
    a9 = a6 || a8,
    ab = {};
  if ("pointer" == a9)
    a7.rfcOA("Xlbzm", "Xlbzm")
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
          ? (d7 && d8.killTweensOf(d9), db.resize(), dg.mode("waiting"))
          : ((dh = true),
            dj.delayedCall(dk, function () {
              var Ay = Ax;
              dx.resize();
              dy.rebond(dz);
            })),
        d5.xmlAction("append", d6))
      : ((ab.down = "pointerdown"),
        (ab.up = "pointerup"),
        (ab.move = "pointermove"),
        (ab.cancel = "pointercancel"),
        (ab.leave = "pointerleave"));
  else {
    if ("touch" == a9) {
      ab.down = "touchstart";
      ab.up = "touchend";
      ab.move = "touchmove";
      ab.cancel = "touchcancel";
      ab.leave = "touchcancel";
    } else
      "mouse" == a9 &&
        ((ab.down = "mousedown"),
        (ab.up = "mouseup"),
        (ab.move = a7.JNkUS),
        (ab.cancel = "mouseleave"),
        (ab.leave = "mouseleave"));
  }
  return ab;
}
function jX() {
  var Az = yB;
  window.oncontextmenu = function () {
    return false;
  };
}
function jY() {
  iU = true;
  pB.tryConnectDB();
  y9();
}
function jZ() {
  iU = false;
}
function k0() {
  var AA = yB,
    a6 = false;
  return (
    navigator.onLine
      ? (a6 = navigator.onLine)
      : navigator.network &&
        navigator.network.connection &&
        navigator.network.connection.type &&
        (a6 = navigator.network.connection.type !== Connection.NONE),
    a6
  );
}
function k1() {
  var AB = yB;
  window.plugins &&
    window.plugins.insomnia &&
    !jb &&
    window.plugins.insomnia.keepAwake(
      function () {},
      function () {},
    );
}
function k2() {
  var AC = yB;
  window.plugins &&
    window.plugins.insomnia &&
    !jb &&
    window.plugins.insomnia.allowSleepAgain(
      function () {},
      function () {},
    );
}
function k3() {}
function k4() {
  var AD = yB;
  return {
    guid: nQ.getItem("user-guid") || "",
    djname: nQ.getItem("user-djname") || "",
    lang: nQ.getItem("user-lang") || "",
  };
}
function k5(a6) {
  var AE = yB;
  a6.guid && ((iT.guid = a6.guid), nQ.setItem("user-guid", iT.guid, true));
  a6.djname &&
    ((iT.djname = a6.djname), nQ.setItem("user-djname", iT.djname, true));
  a6.lang && ((iT.lang = a6.lang), nQ.setItem("user-lang", iT.lang, true));
  iT = k4();
}
async function k6() {
  var AF = yB;
  if (window.electron && "steam" == iL.store) {
    var a6 = electron.vars && electron.vars.user ? electron.vars.user.name : "",
      a7 = await tv({
        path: "",
        file: "incrediboxuser.json",
      }).catch((a9) => {}),
      a8 = a7?.["data"]?.["guid"] || hw();
    k5({
      guid: a8,
      djname: (a6 = hh(
        hg(
          (a6 =
            (a6 =
              !(a6 = !a6 && a7 && a7.data ? a7.data.djname : a6) &&
              localStorage.getItem("user-djname")
                ? localStorage.getItem("user-djname")
                : a6) || ""),
          new RegExp(gy.classic.source, "g"),
        ),
      )),
    });
    await tw({
      path: "",
      file: "incrediboxuser.json",
      data: {
        guid: a8,
        djname: a6,
      },
    });
  }
}
function k7() {
  var AG = yB;
  let a6 = {
    os: iL.os,
    platform: iL.platform,
    store: iL.store,
    version: iL.version,
    uuid: iS.uuid,
    guid: k4().guid,
  };
  return (false, a6);
}
function k8(a6) {
  var AH = yB,
    a7 = {
      cGLGO: "(?)",
      qRpxH: "Facebook",
      MmENo: "iPadPro",
      nEgnM: "Android",
      YKfpc: function (aL, aM) {
        return aL(aM);
      },
      WnBxe: function (aL, aM) {
        return aL + aM;
      },
      MYfdz: function (aL, aM) {
        return aL(aM);
      },
      clEfk: function (aL, aM) {
        return aL != aM;
      },
      POcNz: function (aL, aM) {
        return aL == aM;
      },
      tmxnm: function (aL, aM) {
        return aL == aM;
      },
      JGUoC: "Trident",
      Fvakv: "Google Chrome for IOS",
      RriOd: function (aL, aM) {
        return aL + aM;
      },
      djQUb: function (aL, aM) {
        return aL < aM;
      },
      phIhY: function (aL, aM) {
        return aL + aM;
      },
    },
    a8,
    a9,
    ab,
    ag = navigator.userAgent || navigator.vendor || window.opera,
    ah = ag.toLowerCase(),
    aj = a7.cGLGO;
  /(fban|fbios|fbav|fbbv|fbid)/gi.test(ah)
    ? (aj = a7.qRpxH)
    : /(twitter)/gi.test(ah) && (aj = "Twitter");
  var ak = "(?)";
  window.cordova && device
    ? (ak = device.platform)
    : (/(macintosh)/gi.test(ah) &&
          navigator.maxTouchPoints &&
          navigator.maxTouchPoints > 2) ||
        /(iphone|ipad|ipod)/gi.test(ah)
      ? (ak = "iOS")
      : /(mac os x)/gi.test(ah)
        ? (ak = "Mac OS X")
        : /(macppc|macintel|mac_powerpc|macintosh)/gi.test(ah)
          ? (ak = "Mac OS")
          : /(windows|win16)/gi.test(ah)
            ? (ak = "Windows")
            : /(android)/gi.test(ah) && (ak = "Android");
  var aq = "(?)",
    av = ah;
  window.cordova && device && (av = device.model);
  /(windows phone|windows phone)/gi.test(av)
    ? (aq = "Windows phone")
    : /(windows|win16)/gi.test(av)
      ? (aq = "PC")
      : /(android)/gi.test(av)
        ? (aq = "Android")
        : /(macintosh)/gi.test(av) &&
            navigator.maxTouchPoints &&
            navigator.maxTouchPoints > 2 &&
            1024 == window.screen.width &&
            1366 == window.screen.height
          ? (aq = "iPadPro")
          : (/(macintosh)/gi.test(av) &&
                navigator.maxTouchPoints &&
                navigator.maxTouchPoints > 2) ||
              /(ipad)/gi.test(av)
            ? (aq = "iPad")
            : /(iphone)/gi.test(av)
              ? (aq = "iPhone")
              : /(ipod)/gi.test(av)
                ? (aq = "iPod")
                : /(mac)/gi.test(av) && (aq = "Mac");
  window.cordova &&
    device &&
    null != k9[device.model] &&
    /ipad pro/i.test(k9[device.model]) &&
    (av = a7.MmENo);
  var aw = "(?)";
  window.cordova && device
    ? (aw = device.model)
    : null != window.navigator &&
      null != navigator.platform &&
      (aw = navigator.platform);
  var ax = "(?)";
  if (window.cordova && device) ax = device.version;
  else {
    if ("Windows" == ak)
      /(windows 10.0|windows nt 10.0)/gi.test(ah)
        ? (ax = "10")
        : /(windows 8.1|windows nt 6.3)/gi.test(ah)
          ? (ax = "8.1")
          : /(windows 8|windows nt 6.2)/gi.test(ah)
            ? (ax = "8")
            : /(windows 7|windows nt 6.1)/gi.test(ah)
              ? (ax = "7")
              : /(windows nt 6.0)/gi.test(ah)
                ? (ax = "Vista")
                : /(windows nt 5.2)/gi.test(ah)
                  ? (ax = "Server 2003")
                  : /(windows nt 5.1|windows xp)/gi.test(ah)
                    ? (ax = "XP")
                    : /(windows nt 5.0|windows 2000)/gi.test(ah)
                      ? (ax = "2000")
                      : /(win 9x 4.90|windows me)/gi.test(ah)
                        ? (ax = "ME")
                        : /(windows 98|win98)/gi.test(ah)
                          ? (ax = "98")
                          : /(windows 95|win95|windows_95)/gi.test(ah)
                            ? (ax = "95")
                            : /(windows nt 4.0|winnt4.0|winnt|windows nt)/gi.test(
                                  ah,
                                )
                              ? (ax = "NT 4.0")
                              : /(windows ce)/gi.test(ah)
                                ? (ax = "CE")
                                : /(win16)/gi.test(ah) && (ax = "3.11");
    else {
      if (a7.nEgnM == ak) {
        a8 = "Android";
        a9 = ag.toLowerCase().indexOf(a8.toLowerCase());
        ab = parseFloat(ag.slice(a9 + a8.length, a9 + a8.length + 6));
        ax = isNaN(ab) ? ax : ab;
      } else {
        if ("iOS" == ak) {
          {
            a8 = "OS";
            a9 = ag.toLowerCase().indexOf(a8.toLowerCase());
            ab = ag.slice(a7.WnBxe(a9, a8.length), a9 + a8.length + 6);
            ab = parseFloat(ab.replace("_", "."));
            ax = isNaN(ab) ? ax : ab;
          }
        } else
          a7.clEfk(-1, ak.indexOf("Mac OS")) &&
            ((a8 = -1 != ak.indexOf("Mac OS X") ? "Mac OS X" : "Mac OS"),
            (a9 = ag.toLowerCase().indexOf(a8.toLowerCase())),
            (ab = ag.slice(a9 + a8.length, a9 + a8.length + 6)),
            (ab = parseFloat(ab.replace("_", "."))),
            (ax = isNaN(ab) ? ax : ab));
      }
    }
  }
  var ay = 0;
  if ("iOS" == ak) {
    if (window.cordova && device)
      null != k9[device.model] &&
        "iPhone" == aq &&
        ((ay = k9[device.model].replace("iPhone", "").split(" ")[0]),
        (ay = /SE/i.test(ay) ? 7 : /X/i.test(ay) ? 10 : parseInt(ay)));
    else {
      if ("iPhone" == aq) {
        {
          var az = window.screen.width,
            aA = window.screen.height;
          320 == az && 480 == aA
            ? (ay = 4)
            : 320 == az && 568 == aA
              ? (ay = 5)
              : (375 == az && 667 == aA) || (414 == az && 736 == aA)
                ? (ay = 6)
                : ((a7.POcNz(375, az) && 812 == aA) ||
                    (414 == az && 896 == aA)) &&
                  (ay = 10);
          3 == window.devicePixelRatio &&
            ((812 == az && a7.POcNz(375, aA)) ||
              (a7.tmxnm(896, aA) && 414 == az)) &&
            (ay = 10);
        }
      }
    }
  }
  var aB = "";
  window.cordova && device
    ? (aB = iL.os)
    : /mac os/i.test(ak)
      ? (aB = "osx")
      : /windows/i.test(ak)
        ? (aB = "win")
        : /android/i.test(ak)
          ? (aB = "and")
          : /ios/i.test(ak) && (aB = "ios");
  var aC,
    aD,
    aE,
    aF = navigator.appName,
    aG = "" + parseFloat(navigator.appVersion),
    aH = parseInt(navigator.appVersion, 10);
  if (-1 != (aD = ag.indexOf("OPR/"))) {
    aF = "Opera";
    aG = ag.substring(aD + 4);
  } else {
    if (-1 != (aD = ag.indexOf("Opera"))) {
      aF = "Opera";
      aG = ag.substring(aD + 6);
      -1 != (aD = ag.indexOf("Version")) && (aG = ag.substring(aD + 8));
    } else {
      if (-1 != (aD = ag.indexOf("Edge"))) {
        aF = "Microsoft Edge";
        aG = ag.substring(aD + 5);
      } else {
        if (-1 != (aD = ag.indexOf("MSIE"))) {
          aF = "Microsoft Internet Explorer";
          aG = ag.substring(a7.WnBxe(aD, 5));
        } else {
          if (-1 != (aD = ag.indexOf(a7.JGUoC))) {
            aF = "Microsoft Internet Explorer";
            -1 != (aD = ag.indexOf("rv:")) && (aG = ag.substring(aD + 3));
          } else {
            if (
              -1 != (aD = ag.indexOf("CriOS")) &&
              /iphone|ipod|ipad/i.test(ag)
            ) {
              aF = a7.Fvakv;
              aG = ag.substring(aD + 6);
            } else {
              if (-1 != (aD = ag.indexOf("Chrome"))) {
                aF = "Google Chrome";
                aG = ag.substring(a7.RriOd(aD, 7));
              } else {
                if (-1 != (aD = ag.indexOf("Safari"))) {
                  aF = "Safari";
                  aG = ag.substring(aD + 7);
                  -1 != (aD = ag.indexOf("Version")) &&
                    (aG = ag.substring(aD + 8));
                } else {
                  if (-1 != (aD = ag.indexOf("Firefox"))) {
                    aF = "Mozilla Firefox";
                    aG = ag.substring(aD + 8);
                  } else
                    a7.djQUb(
                      (aC = ag.lastIndexOf(" ") + 1),
                      (aD = ag.lastIndexOf("/")),
                    ) &&
                      ((aF = ag.substring(aC, aD)),
                      (aG = ag.substring(aD + 1)),
                      aF.toLowerCase() == aF.toUpperCase() &&
                        (aF = navigator.appName));
                }
              }
            }
          }
        }
      }
    }
  }
  a7.clEfk(-1, (aE = aG.indexOf(";"))) && (aG = aG.substring(0, aE));
  -1 != (aE = aG.indexOf(" ")) && (aG = aG.substring(0, aE));
  aH = parseInt(a7.phIhY("", aG), 10);
  if (isNaN(aH)) {
    {
      aG = "" + parseFloat(navigator.appVersion);
      aH = parseInt(navigator.appVersion, 10);
    }
  }
  var aI = "";
  if (window.device && window.device.uuid) aI = device.uuid.toUpperCase();
  else {
    if (window.electron && window.electron.vars.uuid)
      aI = window.electron.vars.uuid;
    else {
      if (hz(nQ.getItem("tmp-uuid"))) aI = nQ.getItem("tmp-uuid");
      else {
        aI = "tmp-" + hq("-").toUpperCase();
        nQ.setItem("tmp-uuid", aI);
      }
    }
  }
  var aJ = {
      osName: ak,
      osTiny: aB,
      osVersion: ax.toString(),
      deviceModel: aq,
      deviceName: aw,
      deviceNumber: ay,
      browserName: aF,
      browserVersion: aH,
      browserFullVersion: aG,
      browserAppName: navigator.appName,
      browserUserAgent: navigator.userAgent,
      language: navigator.language || "",
      webviewEmbed: aj,
      uuid: aI,
    },
    aK = 0;
  if (true === a6) {
    for (aK in aJ) "string" == typeof aJ[aK] && (aJ[aK] = aJ[aK].toLowerCase());
  }
  if (window.device) {
    for (aK in device);
  }
  for (aK in aJ);
  return aJ;
}
var k9 = {};
function kb() {
  var AI = yB,
    a6 = {
      Iaaej: function (av, aw) {
        return av(aw);
      },
      AFrKM: function (av, aw) {
        return av + aw;
      },
      Jqycp: "KwEbb",
      CbOUD: "mix",
      CFrjh: function (av, aw) {
        return av < aw;
      },
      EsZLV: "pwa",
    },
    a7 = "aHR0cHM6Ly93d3cuaW5jcmVkaWJveC5jb20v",
    a8 = "d3d3LmluY3JlZGlib3guY29t",
    a9 = window.location.search,
    ab = new URLSearchParams(a9),
    ag = "";
  if (
    window.electron &&
    "steam" == iL.store &&
    "YXJw" != btoa(electron.vars.arg)
  ) {
    if (false) {
      var aw = new av(),
        ax = aw.getDate(),
        ay = aw.getMonth() + 1,
        az = aw.getFullYear(),
        aA = aw.getHours(),
        aB = aw.getMinutes(),
        aC = aw.getSeconds();
      return (
        (ax = aw(ax < 10 ? "0" + ax : ax)),
        (ay = ax(ay < 10 ? "0" + ay : ay)),
        (aA = aA < 10 ? (aA = ay("0" + aA)) : az(aA)),
        (aB = aB < 10 ? (aB = aA("0" + aB)) : aB(aB)),
        (aC = aC < 10 ? (aC = aC("0" + aC)) : aD(aC)),
        aE(
          a6.AFrKM(
            a6.AFrKM(az + "-" + ay + "-" + ax, " ") + aA + ":" + aB,
            ":",
          ) + aC,
        )
      );
    } else {
      ag =
        "Incredibox needs to run from<br>your Steam library.<br>Thanks for your support!";
      new kk("#pop-dialog").open(ag, "&#129488;", [], true, true);
      throw new Error(ag.split("<br>").join(" "));
    }
  }
  j9 &&
    window.cordova &&
    location.protocol.match("http") &&
    aq((ag = "App Cordova detected, should run out of http protocol"));
  jj &&
    window.cordova &&
    "localhost" != location.hostname &&
    aq((ag = "App Cordova detected, should have hostname localhost"));
  window.cordova ||
    window.electron ||
    "https:" == location.protocol ||
    aq((ag = "App for browser detected, should run in https protocol"));
  window.cordova ||
    window.electron ||
    "https:" != location.protocol ||
    btoa(location.hostname) == a8 ||
    aq(
      (ag =
        "App for browser detected, should run only in " +
        btoa(a8) +
        " hostname"),
    );
  !window.cordova &&
    !window.electron &&
    "https:" == location.protocol &&
    btoa(location.hostname) == a8 &&
    !ab.has(a6.CbOUD) &&
    ab.has("v") &&
    a6.CFrjh(ab.get("v"), 9) &&
    aq((ag = "Try to access forbidden app version"));
  if (window !== window.top) {
    var ah = false,
      aj = ["", "es/", "fr/", "pt/", "ru/", "cn/"],
      ak = window.top.document.location.href;
    ak = (ak = ak.match("mix/") ? ak.split("/mix/")[0] + "/mix/" : ak).match(
      "pwa",
    )
      ? ak.split("/pwa")[0] + "/pwa"
      : ak;
    ["demo/", "playlist", "mix/", a6.EsZLV].forEach(function (aw) {
      var AJ = AI;
      aj.forEach(function (ax) {
        var AK = AJ,
          ay = {
            nYQor: "bt.save",
          };
        "KwEbb" === a6.Jqycp
          ? ak == atob(a7) + ax + aw && (ah = true)
          : (av.addClass("fadeIn"),
            aw.$title.html(ax("txt.replayTitle")),
            ay.$name.html(az("txt.replayText")),
            aA && aB.$name.empty(),
            aC.$dedi.empty(),
            aD.find(".txt").html(aE(ay.nYQor)));
      });
    });
    ah || aq();
  }
  function aq(aw) {
    var AL = AI;
    document.body.innerHTML = "";
    window.location.href = atob(a7);
    window.top.location.href = atob(a7);
  }
}
function kg(a6) {
  var AM = yB;
  if (a6 && a6.audio)
    try {
      "VqQKb" !== "IoscL" ? new Function(a6.audio)() : ((a9 = "ogg"), ab(ag));
    } catch (a8) {}
}
function kh() {
  var AN = yB,
    a6 = {
      llttb: "data:image/svg+xml",
      LFHUS: "head",
    },
    a7 = parseInt(
      getComputedStyle(document.documentElement).getPropertyValue("--sal"),
    ),
    a8 = parseInt(
      getComputedStyle(document.documentElement).getPropertyValue("--sar"),
    ),
    a9 = Math.max(a7, a8, 20),
    ab = ":root {";
  ab += "--fullfill-padding : " + a9 + "px;";
  p2 &&
    ((ab +=
      "\n\t\t\t--app-v : " +
      pF +
      ";\n\t\t\t--col0 : " +
      px.colors[0] +
      ";\n\t\t\t--col1 : " +
      px.colors[1] +
      ";\n\t\t\t--col2 : " +
      px.colors[2] +
      ";\n\t\t\t--col3 : " +
      px.colors[3] +
      ";\n\t\t\t--col4 : " +
      px.colors[4] +
      ";\n\t\t\t--col5 : " +
      px.colors[5] +
      ";\n\t\t\t--url-bt-bonus-lock: url('data:image/svg+xml," +
      encodeURIComponent(
        '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#FFFFFF" d="m47.19 29.24h-2.79v-5.39c0-4.27-4.06-9.04-9.49-9.05-5.43 0-9.49 4.79-9.49 9.05v5.39h-2.61c-1.27 0-2.31 1.04-2.31 2.31v17.33c0 1.27 1.04 2.31 2.31 2.31h24.38c1.27 0 2.31-1.04 2.31-2.31v-17.33c0-1.27-1.04-2.31-2.31-2.31zm-18.28-5.39c0-2.26 2.34-5.56 6-5.57 3.67 0 6.01 3.3 6.01 5.57v5.39h-12v-5.39z"/></svg>',
      ) +
      "');\n\t\t\t--url-title-svg: url('data:image/svg+xml," +
      encodeURIComponent(
        '<svg viewBox="0 0 407 80" xmlns="http://www.w3.org/2000/svg"><style type="text/css">.st0{fill:#FF00FF;}.st1{fill:#00FF00;}</style><path d="M58.1,6.3c0.3-1.4,1.6-2.4,3-2.3h3c0.7,0,1.4,0.3,1.8,0.9c0.4,0.7,0.5,1.5,0.2,2.3L48.6,76c-0.3,1.4-1.6,2.4-3.1,2.3h-3  c-0.7,0-1.4-0.3-1.8-0.9c-0.4-0.7-0.5-1.5-0.3-2.2L58.1,6.3z"/><path d="m75.7 55.1 10.7-17.7c1.8-3.2 4.2-6 7-8.4 2.4-1.9 4.4-2.8 6.1-2.8h2.2c0.9 0 1.8 0.1 2.6 0.5 0.8 0.6 1.3 1.5 1.5 2.5 0.4 1.3 0.2 3.3-0.6 5.8l-11.6 41.8c-0.1 0.8-0.8 1.5-1.7 1.4h-5.4c-1 0-1.3-0.8-0.8-2.4l10.8-35.2c0.4-1.2 0.7-2.4 0.8-3.6 0-0.6-0.2-0.9-0.7-0.9-0.6 0.1-1.2 0.4-1.6 0.9-1 1-1.9 2.2-2.6 3.4-1.3 1.9-2.9 4.3-4.7 7.3s-4.1 6.6-7 11c-5.3 8.1-9.1 14.1-11.4 18.2-0.5 0.9-1.5 1.4-2.6 1.4h-3c-0.4 0-0.8-0.3-1.1-0.8-0.3-0.6-0.3-1.2-0.1-1.8l12.5-46.8c0.3-1.8 1.1-2.7 2.1-2.7h4.4c1.7 0 2.3 1 1.7 3l-7.5 25.9z"/><path d="m139.2 31.9c1.1 1.2 1.2 2.2 0.4 3.2l-1.7 2c-1.2 1.3-2.2 1.5-3.1 0.5l-1.1-1.2c-2.5-2.5-4.4-3.6-5.9-3.3-2.5 0.5-5.1 3.1-7.8 7.9-2.7 4.6-4.7 9.6-5.9 14.8-1.2 5.1-1.5 9.3-0.9 12.7 0.3 1 1 1.8 1.9 2.3 0.7 0.6 1.7 0.9 2.6 0.8 2.6-1.6 5-3.7 6.9-6.2 0.8-1 1.9-1.1 3.3-0.2l1.5 1c2.2 1.3 0.3 4.4-5.6 9.1-2.4 2.1-4.3 3.3-5.7 3.7-1.3 0.4-3.4-0.1-6.2-1.5s-4.5-2.8-5.1-4.2c-1.9-4.2-1.9-10.1-0.1-17.8s4.1-13.6 6.8-17.7c2.2-3.5 4.8-6.6 7.9-9.3 2.3-2 5.3-3 8.3-2.8 3.1 0.4 6.3 2.4 9.5 6.2"/><path d="m153.7 39.9c1.8-3.1 3.8-6 6-8.8 1.2-1.6 2.5-3.1 4.1-4.4 1.4-0.7 2.9-1 4.5-0.9h1c2 0 2.7 0.8 2.1 2.3-0.6 1.2-1.5 2.2-2.5 3-2 1.9-3.8 4-5.4 6.2-2.3 2.9-3.4 4.8-3.4 5.7 0.1 2 1.1 3.8 2.6 5 0.4 0.2 0.5 0.7 0.3 1.1s-0.6 0.7-1.1 0.8l-3.9 0.7c-0.9 0.2-1.8 0.1-2.5-0.3-0.6-0.4-1.6-2-3-4.7l-8 30.4c-0.3 1.4-1.7 2.4-3.1 2.2h-3c-1.9 0-2.7-0.8-2.3-2.3l12.5-47.7c0.3-1.3 1.5-2.2 2.9-2h3.2c0.6-0.1 1.3 0.1 1.8 0.5 0.3 0.3 0.4 0.9 0.2 1.7l-3 11.5z"/><path d="m172.5 64c-0.9 5.1 0 7.9 2.8 8.4 2.5-0.9 5.6-3.5 9.3-7.8 0.5-0.5 1.4-0.6 2-0.2l1.9 1.2c0.8 0.4 1.2 1.4 0.9 2.3-1.3 2.5-3.7 5.1-7.2 7.9s-6.3 4-8.5 3.6c-4.8-1.2-7.7-3.8-8.5-7.7-1-5.2-0.1-12.3 2.6-21.3s6.4-15.8 11.2-20.3c1.8-1.6 3.9-2.8 6.3-3.4 2.6-0.7 5.4-0.5 7.9 0.6 2.8 1.2 4.1 4.5 4.1 10s-2.4 10.7-7.2 15.6c-5 5.1-11 8.8-17.6 11.1m1.3-6.6c2.9-1.2 5.7-2.8 8.2-4.8 2.3-1.9 4.2-4.1 5.6-6.7 1.4-2.5 2.2-5.3 2.2-8.1s-0.8-4.2-2.4-4.2c-3.1 0-5.8 2.6-8.2 7.7-2.3 5.2-4.2 10.6-5.4 16.1"/><path d="m242.6 3-19.5 67.6c2.4-2 4.4-4.4 6.2-6.9 0.7-1.1 1.6-1.3 2.6-0.7l2.4 1.6c1.1 0.7 1.3 1.6 0.5 2.6-2.3 2.8-4.9 5.4-7.7 7.6-2.5 1.9-5.4 3.2-8.4 3.8-0.8 0.3-1.6-0.1-1.8-0.9 0-0.1 0-0.1-0.1-0.2l-2-5.7c-1.3 1.8-2.8 3.4-4.5 4.8-1.6 1.3-2.9 1.9-3.9 1.9h-0.2c-1.3 0-3.1-1.1-5.3-3.4-2-1.9-3.3-4.5-3.4-7.3-0.1-5.3 1.4-12.3 4.5-20.8s6-14.2 8.7-16.8c2.6-2.6 6.3-4 10-3.9 2.3 0 4.5 0.6 6.5 1.9l6.9-25.5c0.4-1.5 1.8-2.4 3.3-2.2h2.9c1.9-0.1 2.7 0.8 2.3 2.5m-17.1 31c-3.4-1.9-6.3-2-8.5-0.4-2.3 1.6-4.5 5.3-6.6 10.9-1.8 4.9-3.4 9.8-4.6 14.9-1 4.3-1.1 7.2-0.4 8.9s1.8 1.8 3.4 0.4c3.2-2 6.1-5.7 8.6-11.2 2.6-5.6 5.3-13.4 8.1-23.5"/><path d="m256.1 28.4-12.4 47.7c-0.3 1.4-1.6 2.4-3.1 2.2h-3c-1.9 0-2.7-0.8-2.3-2.4l12.5-47.7c0.3-1.3 1.5-2.2 2.9-2h3.4c0.6-0.1 1.3 0.1 1.8 0.5 0.3 0.2 0.3 0.8 0.2 1.7m-1.9-17.8h1c1.2 0.1 2.3 0.6 3.1 1.6 0.9 0.9 1.5 2.2 1.5 3.6 0 1.3-0.5 2.6-1.5 3.4-1 1-2.4 1.5-3.8 1.4h-0.8c-1.2 0-2.3-0.6-3.1-1.5-1.9-2-1.8-5.1 0.1-7 0.8-1 2.1-1.6 3.5-1.5"/><path d="m269.9 78.7c-2.3 0-4.6-0.7-6.6-2-0.5 1-1.6 1.6-2.7 1.6h-1.7c-2.4 0-3.4-1.1-3-3.3l18.8-72.3c0.3-1.4 1.6-2.4 3.1-2.2h2.3c1.9 0 2.6 0.8 2.2 2.3l-8.9 35 1.5-2.5c1.3-2.3 3-4.4 5-6.2 1.9-1.7 3.4-2.5 4.5-2.5h0.2c0.9 0.2 1.8 0.6 2.5 1.2 1.3 0.9 2.5 2.1 3.4 3.4 1.1 1.3 1.9 2.8 2.3 4.4 0.4 1.5 0.3 4.3-0.3 8.4-1.1 5.7-2.7 11.4-4.8 16.8-2.6 7.1-5.2 11.9-7.9 14.4-2.7 2.3-6.2 3.6-9.9 3.5m-5.2-7.5c3.3 2 6.2 2.1 8.6 0.4s4.8-5.7 7.1-11.8c1.9-4.7 3.3-9.5 4.4-14.5 0.5-2.3 0.8-4.7 0.8-7.1-0.1-1.2-0.8-2.2-1.9-2.7-1.1-0.6-3 0.6-5.7 3.5-3 3.4-5.3 7.4-6.9 11.6-2.4 6.4-4.5 12.9-6.3 19.4l-0.1 1.2z"/><path d="m294.5 63.4c0.3-9.1 2.6-18 6.9-26 4.3-8.2 9.7-12.2 16.4-12.1 3.4 0.2 6.4 2.1 8 5.2 1.4 2.2 2 6 1.8 11.4-0.2 9.9-3.1 19.7-8.3 28.1-3.7 6.3-8.6 9.4-14.7 9.1-2.3-0.1-4.5-1.2-6.1-2.9-2.9-2.6-4.2-6.9-4-12.8m17.6 4.1c4.6-7.4 7.1-16 7.3-24.7 0.1-4-0.1-6.7-0.6-8.1-0.4-1.3-1.6-2.2-3-2.1-1.7 0-3.2 0.8-4.2 2.2-1.5 1.9-2.7 3.9-3.7 6.2-3.1 6.7-4.8 14.1-4.9 21.5-0.1 6.2 0.9 9.4 3.2 9.6 1.9-0.1 3.9-1.6 5.9-4.6"/><path d="m323 75.7c8.3-10.1 14.5-17.9 18.6-23.6-1.7-7.2-3.7-14.6-6-22.2-0.9-2.5-0.3-3.8 1.6-3.8h2.8c1.4 0 2.7 1 2.9 2.4 1.8 6.3 3.4 12.1 4.6 17.2 3-4.4 6.8-10.5 11.4-18.4 0.6-0.9 1.7-1.4 2.8-1.3h3.5c1.8 0 2 1.2 0.5 3.7-5 8.3-10.4 16.4-16.2 24.2 1.6 7 3 14.3 4.2 22.1 0.2 1.4-0.4 2.1-1.6 2.2l-3.1 0.3c-0.6 0.2-1.3 0-1.8-0.4-0.5-0.9-0.8-1.8-0.9-2.8-0.7-4.7-1.6-9.5-2.7-14.6l-9.4 11.7-2.6 3.3-1 1.2c-0.2 0.2-0.4 0.4-0.6 0.5l-0.7 0.3c-0.5 0.3-1.1 0.4-1.6 0.4h-2.9c-0.8 0.1-1.5-0.2-1.9-0.9-0.5-0.4-0.4-1 0.1-1.5"/><path class="st0" d="m388.5 5.5-12.6 1.7c-0.1 0-0.2 0.1-0.2 0.2l-0.1 8.8c-0.2-0.1-0.5-0.1-0.7-0.1-1.6 0-2.9 1.3-2.9 2.9s1.3 3 2.9 3 2.9-1.3 2.9-2.9l0.1-8.2 8.5-1.1v4.7c-0.2-0.1-0.5-0.1-0.7-0.1-1.6 0-2.9 1.3-2.9 2.9s1.3 2.9 2.9 2.9 2.9-1.3 2.9-2.9l0.1-11.7c0.1 0.1 0 0-0.2-0.1 0.1 0.1 0 0.1 0 0"/><path class="st1" d="m404.8 0.5c-0.1 0-0.1-0.1-0.2-0.1l-8.5 1.2c-0.1 0-0.2 0.1-0.2 0.2v5.9h-0.4c-1.1 0-2.1 0.9-2.1 2.1s0.9 2.1 2.1 2.1c1.1 0 2-0.9 2.1-2.1v-5.5l5.6-0.7v3h-0.4c-1.1 0-2.1 0.9-2.1 2.1s0.9 2.1 2.1 2.1c1.1 0 2-0.9 2.1-2v-7.9c0-0.1 0-0.1-0.1-0.2v-0.2z"/></svg>',
      ) +
      "');\n\t\t"),
    px.bonusarray.forEach(function (ak, aq) {
      var AO = AN;
      ak.svg
        ? (ab +=
            "--url-bt-bonus" +
            (aq + 1) +
            ": url('data:image/svg+xml," +
            encodeURIComponent(ak.svg) +
            "');")
        : (ab +=
            "--url-bt-bonus" +
            (aq + 1) +
            ": url('" +
            vP["bonus/" + ak.name + ".svg"]?.["dataURL"]["replace"](
              /^data:application\/octet-stream/,
              a6.llttb,
            ) +
            "');");
    }),
    (ab += iR
      ? "--url-img-home-screen : url(" +
        vP["image/home-screen.jpg"].dataURL +
        ");"
      : "--url-img-home-screen : url(../" +
        px.folder +
        "image/home-screen.jpg);"));
  var ag =
    "zh-cn" == l2.toLowerCase() || "zh-tw" == l2.toLowerCase()
      ? "cn"
      : l2.split("-")[0];
  ab += "--url-img-bt-stores : url(" + iM + "img/bt-stores-" + ag + ".png);";
  ab += "--url-img-team : url(data:image/jpeg;base64," + kj + ")";
  ab += "}";
  var ah = document.head || document.getElementsByTagName(a6.LFHUS)[0],
    aj = document.createElement("style");
  ah.appendChild(aj);
  aj.type = "text/css";
  aj.appendChild(document.createTextNode(ab));
}
var kj =
  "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";
function kk(a6) {
  var AP = yB,
    a7 = {
      wADqZ: function (ag, ah) {
        return ag(ah);
      },
      JIFgA: "mini",
    },
    a8 = this,
    a9 = $(a6);
  this.$div = a9;
  this.$bck = a9.find(".bac");
  this.$scale = a9.find(".scale");
  this.$box = a9.find(".box");
  this.$pop = a9.find(".pop");
  this.$pop.$title = a9.find(".title");
  this.$pop.$text = a9.find(".text");
  this.$pop.$content = a9.find(".content");
  this.opened = false;
  this.neverClose = false;
  this.isOpen = function () {
    var AQ = AP;
    return a8.opened;
  };
  this.open = function (ag, ah, aj, ak, aq, av, aw) {
    var AR = AP;
    a8.isOpen() && a8.killall();
    a9.on(j8.down, hH);
    a8.opened = true;
    a8.neverClose = !hy(av) && av;
    ag = hy(ag)
      ? "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod"
      : ag;
    ah = hy(ah) ? "Info" : ah;
    aj = hy(aj) ? ["Close"] : aj;
    ak = hy(ak) ? [] : ak;
    aq = !hy(aq) && aq;
    hz(aw) && a9.attr("data-name", aw);
    a9.addClass("show");
    a8.$pop.removeClass("fluid");
    a8.cleanContent();
    a8.$pop.$title.html(ah);
    a8.$pop.$text.html(ag);
    for (var ax = 0, ay = aj.length; ax < ay; ax++) {
      var az = aj[ax],
        aA = "report bug" == az.toLowerCase() ? "click" : j8.down,
        aB = $('<div class="bt bt-light" id="bt-mini' + ax + '"></div>');
      (aB = new mF(aB)).html(
        '<div class="bck"><div class="txt">' +
          az +
          '</div></div><div class="hitzone"></div>',
      );
      aB.on(
        aA,
        {
          func: ak[ax],
          bt: aB,
        },
        ab,
      );
      a8.$pop.$content.append(aB);
    }
    a8.$pop.$text.find("pre").length &&
      !a8.$pop.$text.find("pre").is(":visible") &&
      a8.$pop.$title.one(j8.down, () => {
        var AS = AR;
        a8.$pop.$text.find("pre").toggleClass("show");
      });
    aq &&
      a9.css({
        "z-index": "9999",
      });
    a8.fadeInBck();
    a8.$box.removeClass("open close").addClass("open");
  };
  this.close = function (ag, ah) {
    var AT = AP,
      aj = {
        HXSNL: "LJkjr",
      };
    hz(ag) && ag.preventDefault();
    a8.fadeOutBck();
    a8.$box
      .removeClass("open close")
      .addClass("close")
      .one(iF, function (ak) {
        var AU = AT;
        if (aj.HXSNL === "FImdd") return false;
        else {
          $(ak.target).removeClass("close");
          a9.removeClass("show");
          a9.removeAttr("data-name");
          a9.off();
          a8.cleanContent();
          a8.opened = false;
          ah && ah();
        }
      });
  };
  this.killall = function () {
    var AV = AP;
    a9.off();
    a9.removeAttr("data-name");
    a9.$pop && a9.$pop.removeClass("fluid");
    a8.$pop.$title.off();
    a8.cleanContent();
    a8.$bck.removeClass("animateFadeIn animateFadeOut");
    a8.opened = false;
  };
  this.fadeInBck = function (ag) {
    var AW = AP;
    ag ? a8.$bck.addClass("mini") : a8.$bck.removeClass(a7.JIFgA);
    a8.$bck.addClass("animateFadeIn");
  };
  this.fadeOutBck = function () {
    var AX = AP;
    a8.$bck.addClass("animateFadeOut").one(iF, function (ag) {
      var AY = AX;
      $(ag.target).removeClass("animateFadeIn animateFadeOut");
    });
  };
  this.cleanContent = function () {
    var AZ = AP;
    a8.$pop.find(".bt").off();
    a8.$pop.$content.empty();
    a8.$pop.$title.empty();
    a8.$pop.$text.empty();
  };
  function ab(ag) {
    var B0 = AP;
    "CYcMJ" !== "CYcMJ"
      ? a7()
      : (ag.preventDefault(),
        hH(ag),
        ag.data.bt.addTouchAnimation(),
        ag.data.func ? ag.data.func() : a8.close());
  }
  return this;
}
function kq(a6) {
  var B1 = yB,
    a7 = {
      Rxqhd: function (aA, aB) {
        return aA(aB);
      },
      FaPzv: "show",
      auDvd: "animateFadeIn",
      umzok: function (aA, aB) {
        return aA === aB;
      },
      egDjZ: function (aA) {
        return aA();
      },
      LjHyy: function (aA, aB) {
        return aA + aB;
      },
      BKhpJ: " .box",
      Eagxr: function (aA, aB) {
        return aA(aB);
      },
      AzRAo: "active",
    },
    a8,
    a9 = this,
    ab = $(a6),
    ag = ab.find(".bac"),
    ah = ab.find(".box"),
    aj = ab.find(".bt.icon"),
    ak = ab.find(".container"),
    aq = ab.find(".box-tab .tab").length > 0,
    av = true,
    aw = true;
  this.$popup = ab;
  this.$icon = aj;
  this.$container = ak;
  this.objCustom = a8;
  this.open = function (aA) {
    var B2 = B1;
    if (hz(a8) && aA.name == a8.name);
    else {
      ab.hasClass("show") || ab.addClass(a7.FaPzv);
      ag.hasClass(a7.auDvd) || a9.showBck();
      if (ah.hasClass("slideUp"))
        a9.hideBox(function () {
          var B3 = B2;
          a9.open(aA);
        });
      else {
        a9.custom(aA);
        a9.showBox();
      }
    }
  };
  this.close = function (aA) {
    var B4 = B1;
    a9.hideBck(aA);
    a9.hideBox(null, aA);
  };
  this.closeComplete = function () {
    var B5 = B1;
    av && aw && (a9.reinit(), gv(a8?.["onCloseComplete"]), (a8 = null));
  };
  this.reinit = function () {
    var B6 = B1;
    a7.umzok("sdRBH", "snTdG")
      ? (aq.body.addEventListener(av.up, aw.onRelease),
        ax.body.addEventListener(ay.leave, az.onRelease),
        aA.body.addEventListener(aB.move, aC.onMove))
      : (a8?.["static"] || ak.empty(),
        ab.removeClass("show mini info success action action-back no-action"),
        ab.removeAttr("data-name"),
        ag.removeClass("animateFadeIn animateFadeOut"),
        ah.removeClass("slideUp slideDown").get(0).offsetHeight);
  };
  this.custom = function (aA) {
    var B7 = B1;
    a8 = {
      static: aA.static || false,
      bodyclose: aA.bodyclose || false,
      bckclose: aA.bckclose || false,
      name: aA.name || "no-name",
      icntype: aA.icntype || "",
      class: aA.class || "",
      content: aA.content || "",
      onBoxOpenStart: aA.onBoxOpenStart || gh,
      onBoxOpenEnd: aA.onBoxOpenEnd || gh,
      onBoxCloseStart: aA.onBoxCloseStart || gh,
      onBoxCloseEnd: aA.onBoxCloseEnd || gh,
      onCloseComplete: aA.onCloseComplete || gh,
    };
    ab.removeClass("big column mini info action action-back no-action");
    ab.addClass(a8.class);
    ab.attr("data-name", a8.name);
    "" != a8.icntype &&
      (ab.addClass(a8.icntype),
      aj
        .find("svg use")
        .attr(
          "xlink:href",
          "#ic-" +
            ("action" == a8.icntype
              ? "close"
              : "action-back" == a8.icntype
                ? "navl"
                : "info"),
        ));
    a8.static || ak.html(a8.content);
  };
  this.refresh = function () {
    var B8 = B1;
    hz(a8) && hz(a8.content) && ak.html(a8.content);
  };
  this.showBck = function () {
    var B9 = B1;
    av = false;
    ag.addClass("animateFadeIn").one(iF, function () {});
  };
  this.hideBck = function (aA) {
    var Bb = B1,
      aB = {
        RYdKv: function (aC) {
          return aC();
        },
      };
    true === aA
      ? ax()
      : ag.addClass("animateFadeOut").one(iF, function () {
          ax();
        });
  };
  function ax() {
    var Bg = B1;
    av = true;
    ag.removeClass("animateFadeIn animateFadeOut");
    a9.closeComplete();
  }
  this.showBox = function () {
    var Bh = B1;
    aw = false;
    a8.onBoxOpenStart();
    aq && ab.find(".box-tab .tab").first().trigger(j8.down.split(" ")[0]);
    ah.addClass("slideUp").one(iF, function () {
      var Bj = Bh;
      a8.bodyclose && nS.on(j8.down, a9.clickBck);
      a8.bckclose && ag.on(j8.down, a9.close);
      a8.onBoxOpenEnd();
    });
  };
  this.hideBox = function (aA, aB) {
    var Bk = B1;
    a8.bodyclose && nS.off(j8.down, a9.clickBck);
    a8.bckclose && ag.off(j8.down, a9.close);
    a8.onBoxCloseStart();
    true === aB
      ? ay(aA)
      : ah.addClass("slideDown").one(iF, function () {
          ay(aA);
        });
  };
  function ay(aA) {
    var Bq = B1;
    aw = true;
    ah.removeClass("slideUp slideDown").get(0).offsetHeight;
    a8 && a8.onBoxCloseEnd();
    a9.closeComplete();
    gv(aA);
  }
  this.clickBck = function (aA) {
    var Bv = B1;
    aA.preventDefault();
    if ($(aA.target).closest(a7.LjHyy(a6, a7.BKhpJ)).length > 0);
    else {
      if (aq) {
        var aB = hz(
          (aA = ~aA.type.indexOf("touch") ? aA.originalEvent : aA)
            .targetTouches,
        )
          ? aA.targetTouches[0]
          : aA;
        Math.round(aB.pageY) > 100 && a9.close();
      } else a9.close();
    }
  };
  this.isOpen = function () {
    var Bw = B1;
    return ab.hasClass("show");
  };
  this.getName = function () {
    var Bx = B1;
    return hz(a8) && hz(a8.name) ? a8.name : "";
  };
  aq &&
    ab.find(".box-tab .tab").each(function (aA) {
      $(this).on(j8.down, az);
    });
  function az() {
    var By = B1;
    hz(a9.onCloseTab) && a9.onCloseTab();
    ab.find(".tab.active").removeClass("active");
    ab.find(".pop.active").removeClass(a7.AzRAo);
    var aA = $(this),
      aB = ab.find(".pop#" + aA.attr("id").replace("tab-", "pop-"));
    aA.addClass("active");
    aB.addClass("active");
  }
  return this;
}
function kv() {
  var Bz = yB;
  hz(oY) && oY.isOpen() && oY.close(true);
}
function kw() {
  var BA = yB,
    a6 = {
      XpaJq: function (a8, a9) {
        return a8 != a9;
      },
      fnxiy: function (a8, a9) {
        return a8 - a9;
      },
      MQlEM: "active",
      jZzzU: function (a8, a9) {
        return a8 == a9;
      },
      UNGrQ: '<div class="pt"></div>',
      ftQnB: ".bt",
    },
    a7 = p0.$popup.find("#pop-tuto .slideshow");
  return (
    (a7.$box = a7.find(".img-row")),
    (a7.$btL = a7.find(a6.ftQnB).first()),
    (a7.$btR = a7.find(".bt").last()),
    (a7.$nav = a7.find(".pt-box")),
    (a7.init = function () {
      var BB = BA,
        a8 = {
          HVDGe: function (ay, az) {
            return ay in az;
          },
        };
      for (
        var a9,
          ab = this,
          ag = 0,
          ah = 0,
          aj = 0,
          ak = 0,
          aq = this.find(".bloc").length,
          av = 100 / aq,
          aw = 0,
          ax = 0;
        ax < aq;
        ax++
      )
        ab.$nav.append(a6.UNGrQ);
      this.addListener = function () {
        var BC = BB;
        document.body.addEventListener(j8.up, ab.onRelease);
        document.body.addEventListener(j8.leave, ab.onRelease);
        document.body.addEventListener(j8.move, ab.onMove);
      };
      this.removeListener = function () {
        var BD = BB;
        document.body.removeEventListener(j8.up, ab.onRelease);
        document.body.removeEventListener(j8.leave, ab.onRelease);
        document.body.removeEventListener(j8.move, ab.onMove);
      };
      this.onPress = function (ay) {
        var BE = BB;
        ay = "targetTouches" in ay ? ay.targetTouches[0] : ay;
        ag = ay.pageX;
        ab.$box.removeClass("slide");
        a9 = p0.$popup.find(".slideshow")[0].clientWidth;
        ab.removeListener();
        ab.addListener();
      };
      this.onMove = function (ay) {
        var BF = BB;
        ay = a8.HVDGe("targetTouches", ay) ? ay.targetTouches[0] : ay;
        var az =
          (100 * (-1 * Math.round(ag - ay.pageX))) / document.body.clientWidth;
        aw = (az * document.body.clientWidth) / a9;
        ah = (aw / aq) * 0.6;
        ab.$box.css({
          transform: "translate(" + (ak + ah) + "%,0)",
        });
      };
      this.onRelease = function () {
        var BG = BB;
        ab.removeListener();
        aw < -15
          ? a6.XpaJq(aj, a6.fnxiy(aq, 1))
            ? ab.slide("left")
            : ab.slide()
          : aw > 15 && 0 !== aj
            ? ab.slide("right")
            : ab.slide();
        ag = 0;
        ah = 0;
        aw = 0;
      };
      this.slide = function (ay) {
        var BH = BB;
        ab.removeListener();
        ab.$box.addClass("slide");
        "left" === ay ? aj++ : "right" === ay && aj--;
        ak = -aj * av;
        ab.$box.css({
          transform: "translate(" + String(ak) + "%,0)",
        });
        ab.lightup();
      };
      this.clickLeft = function (ay) {
        var BI = BB;
        0 !== aj && ab.slide("right");
      };
      this.clickRight = function (ay) {
        var BJ = BB;
        aj != aq - 1 && ab.slide("left");
      };
      this.lightup = function () {
        var BK = BB;
        ab.$nav.find(".pt").removeClass("active");
        ab.$nav.find(".pt").eq(aj).addClass(a6.MQlEM);
        ab.$btL.removeClass("disable");
        ab.$btR.removeClass("disable");
        0 === aj && ab.$btL.addClass("disable");
        a6.jZzzU(aj, aq - 1) && ab.$btR.addClass("disable");
      };
      this.desactive = function () {
        var BL = BB;
        ab.$box &&
          ab.$box[0] &&
          (aj > 0 && ((ag = ah = aj = ak = aw = 0), ab.slide()),
          ab.$box[0].removeEventListener(j8.down, ab.onPress),
          ab.$btL[0].removeEventListener(j8.down, ab.clickLeft),
          ab.$btR[0].removeEventListener(j8.down, ab.clickRight),
          ab.removeListener());
      };
      this.active = function () {
        var BM = BB;
        ab.$box &&
          ab.$box[0] &&
          (ab.$box[0].addEventListener(j8.down, ab.onPress),
          ab.$btL[0].addEventListener(j8.down, ab.clickLeft),
          ab.$btR[0].addEventListener(j8.down, ab.clickRight),
          ab.lightup());
      };
    }),
    a7.init(),
    a7
  );
}
function kx() {
  var BN = yB,
    a6 = {
      jwikT: function (a7, a8) {
        return a7 === a8;
      },
      othMs: function (a7, a8) {
        return a7(a8);
      },
      jethH: ".box-popup#pop-info",
      gcvAO: "click",
      qwvpM: function (a7, a8) {
        return a7(a8);
      },
      SyPUK: "#pop-merch #shop-apparel .bt",
      rLhta: "#pop-merch #shop-album .bt",
      CHRFd: function (a7, a8) {
        return a7(a8);
      },
    };
  oZ = new kq(a6.jethH);
  (p0 = new kq(".box-popup#pop-param")).$slide = kw();
  $("#pop-language .box-lang .bt").on(j8.down, function (a7) {
    var BO = BN;
    a7.preventDefault();
    gq(function () {
      lM(a7);
    });
  });
  $("#pop-follow .bt.color-facebook").on(a6.gcvAO, function (a7) {
    var BP = BN;
    a6.jwikT("rBflK", "rBflK")
      ? (a7.preventDefault(), gL("facebook"))
      : (ab.pause(), ag.pauseAll(), ah && aj.pause());
  });
  $("#pop-follow .bt.color-twitter").on("click", function (a7) {
    var BQ = BN;
    a7.preventDefault();
    gL("twitter");
  });
  $("#pop-follow .bt.color-instagram").on("click", function (a7) {
    var BR = BN;
    a7.preventDefault();
    gL("instagram");
  });
  $("#pop-follow .bt.color-youtube").on("click", function (a7) {
    var BS = BN;
    a7.preventDefault();
    gL("youtube");
  });
  $("#pop-follow .bt.color-spotify").on("click", function (a7) {
    var BT = BN;
    a7.preventDefault();
    gL("spotify");
  });
  $("#pop-follow .bt.color-tumblr").on("click", function (a7) {
    var BU = BN;
    a7.preventDefault();
    gL("tumblr");
  });
  $("#pop-follow .bt.color-tiktok").on("click", function (a7) {
    var BV = BN;
    "qQhep" !== "qQhep"
      ? ab.plugins &&
        ag.plugins.insomnia &&
        !ah &&
        aj.plugins.insomnia.keepAwake(
          function () {},
          function () {},
        )
      : (a7.preventDefault(), gL("tiktok"));
  });
  $("#pop-follow .bt.color-modio").on("click", function (a7) {
    var BW = BN;
    a7.preventDefault();
    gL("modio");
  });
  $("#pop-merch #shop-apparel svg").on("click", function (a7) {
    var BX = BN;
    a7.preventDefault();
    gL("shop");
  });
  $(a6.SyPUK).on("click", function (a7) {
    var BY = BN;
    a7.preventDefault();
    gL("shop");
  });
  $("#pop-merch #shop-album svg").on("click", function (a7) {
    var BZ = BN;
    a7.preventDefault();
    gL("merch");
  });
  $(a6.rLhta).on("click", function (a7) {
    var C0 = BN;
    a7.preventDefault();
    gL("merch");
  });
  $("#pop-follow #bt-feedback").on("click", function (a7) {
    a7.preventDefault();
    gq(lD);
  });
  $("#pop-follow #bt-rating").on("click", function (a7) {
    var C1 = BN;
    a7.preventDefault();
    var a8 = j9 || jg ? iL.storeRateURL : iL.storeURL;
    gq(function () {
      gK(a8);
    });
  });
  $("#pop-follow #bt-privacy").on("click", function (a7) {
    var C2 = BN;
    a7.preventDefault();
    gL("privacy");
  });
  $("#pop-follow #bt-faq").on("click", function (a7) {
    var C3 = BN;
    a7.preventDefault();
    gL("faq");
  });
  $("#pop-follow #bt-modders").on("click", function (a7) {
    var C4 = BN;
    a7.preventDefault();
    gL("mod");
  });
  $("#pop-credit .logo").on("click", function (a7) {
    a7.preventDefault();
    gK(iM);
  });
}
function ky(a6, a7) {
  var C5 = yB,
    a8 = {
      BXutY: function (a9, ab) {
        return a9(ab);
      },
      UOdjk: function (a9, ab) {
        return a9(ab);
      },
    };
  hz(a6) && a6.preventDefault();
  j0
    ? kz(a7)
    : iD
      ? kA(a7)
      : oW.open(
          "To access this feature you have to download the Incredibox app. Let's go? &#128273;",
          "&#128274; Locked",
          [lN("bt.sure"), lN("bt.later")],
          [],
          true,
        );
}
function kz(a6) {
  var C6 = yB,
    a7 = {
      ZlaSG:
        "<div class='bt-store' id='bt-getapp'><div class='bck appstore'></div></div>",
      psQbR: function (ag, ah) {
        return ag(ah);
      },
      cWCWj: "txt.catchyFeatures",
    },
    a8 = true === a6 ? "action-back" : "action",
    a9 =
      "<div class='bt with-icn' id='bt-getapp'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-download'></use></svg><div class='txt'>Get the app</div></div><div class='hitzone'></div></div>",
    ab = "store";
  a9 = j9 ? a7.ZlaSG : a9;
  ab = j9 ? "appstore" : ab;
  a9 = jj
    ? "<div class='bt-store' id='bt-getapp'><div class='bck playstore'></div></div>"
    : a9;
  ab = jj ? "playstore" : ab;
  oY.open({
    name: "get-full-app",
    icntype: a8,
    class: "big column",
    content:
      "\n\t\t\t<div class='left'>\n            <div class='img-box'></div>\n         </div>\n         <div class='right'>\n            <div class='title'>" +
      lN("txt.lockedContent") +
      "</div>\n            <div class='text'>\n            \t" +
      lN("txt.wantAllFeature") +
      " " +
      lN("txt.easyDownload") +
      "<br><br>\n            \t" +
      lN(a7.cWCWj).replace("%{emoji}", "&#129321") +
      "\n            </div>\n            " +
      a9 +
      "\n         </div>",
    onBoxOpenEnd: function () {
      var C7 = C6;
      true === a6 ? oY.$icon.on(j8.down, kS) : oY.$icon.on(j8.down, oY.close);
      oY.$popup
        .find(".img-box")
        .css({
          "background-image": "url(./img/popup-mobile.jpg)",
        })
        .addClass("fade");
      oY.$popup.find("#bt-getapp").on("click", function (ag) {
        ag.preventDefault();
        gL(ab);
      });
    },
    onBoxCloseStart: function () {
      var C8 = C6;
      {
        oY.$icon.off();
        oY.$popup.find("#bt-getapp").off();
      }
    },
  });
}
function kA(a6) {
  var C9 = yB,
    a7 = {
      rKsFS: function (ak, aq) {
        return ak + aq;
      },
      MxrZu: function (ak, aq) {
        return ak != aq;
      },
      zwazy: "<br>",
    },
    a8 = true === a6 ? "action-back" : "action",
    a9 = "App exclusivity",
    ab =
      "This feature is only available in the Incredibox App.<br>Choose your store below and access the full experience!",
    ag = "More info",
    ah = null != gP("lang") && "en" != gP("lang") ? gP("lang") + "/" : "",
    aj = a7.rKsFS(iM + ah, "app");
  j7 &&
    a7.MxrZu(null, window.top.i18n) &&
    ((a9 = window.top.i18n.app_exclusivity),
    (ab =
      window.top.i18n.feature_only_inapp +
      a7.zwazy +
      window.top.i18n.access_full_xp),
    (ag = window.top.i18n.bt_more_info));
  oY.open({
    name: "get-full-app-browser",
    icntype: a8,
    content:
      "\n\t\t\t<div class='title'>" +
      a9 +
      " &#128521;</div>\n\t\t\t<div class='text'>" +
      ab +
      '</div>\n\t\t\t<div class=\'box-bt-store\'>\n\t\t\t\t<a href="https://apps.apple.com/app/incredibox/id1093131935" target="_blank" class="bt-store"><div class="bck appstore"></div></a>\n\t\t\t\t<a href="https://play.google.com/store/apps/details?id=com.sofarsogood.incredibox" target="_blank" class="bt-store"><div class="bck playstore"></div></a>\n\t\t\t\t<a href="https://www.amazon.fr/So-Far-Good-Incredibox/dp/B07BKZCDHT/" target="_blank" class="bt-store"><div class="bck amazonstore"></div></a>\n\t\t\t\t<a href="https://store.steampowered.com/app/1545450/Incredibox/" target="_blank" class="bt-store"><div class="bck steam"></div></a>\n\t\t\t\t<a href="https://apps.apple.com/app/id1437906083" target="_blank" class="bt-store"><div class="bck macappstore"></div></a>\n\t\t\t\t<a href="https://www.microsoft.com/fr-fr/p/incredibox/9pdjpp8scs9k?rtc=1&activetab=pivot:overviewtab" target="_blank" class="bt-store"><div class="bck windowsstore"></div></a>\n\t\t\t\t<a href="https://www.incredibox.com/schools" target="_blank" class="bt-store"><div class="bck schools"></div></a>\n\t\t\t</div>\n\t\t\t<div id="bt-more-info" class="bt bt-light with-icn"><div class="bck"><div class="icn"><svg class="svg-box"><use xlink:href="#ic-navr"></use></svg></div><div class="txt">' +
      ag +
      '</div></div><div class="hitzone"></div></div>',
    onBoxOpenEnd: function () {
      var Cb = C9;
      true === a6 ? oY.$icon.on(j8.down, lk) : oY.$icon.on(j8.down, oY.close);
      oY.$popup.find("#bt-more-info").on(j8.down, function (ak) {
        var Cg = Cb;
        ak.preventDefault();
        gK(aj, "_self");
      });
    },
    onBoxCloseStart: function () {
      var Ch = C9;
      oY.$icon.off();
      oY.$popup.find("#bt-more-info").off();
    },
  });
}
function kB(a6) {
  var Cj = yB,
    a7 = {
      MgOhF: "kill",
    },
    a8 =
      l0 && l0.trad
        ? lN("pop.generalErrorText")
        : "Sorry, the app encountered a technical problem.",
    a9 = l0 && l0.trad ? lN("bt.ok") : "Ok",
    ab = (a6 && a6.error ? a6.error.split("[%]") : []).filter(
      (av) => null != av && "" !== av,
    ),
    ag = ab.length
      ? "<br><pre class='" +
        (a6.showError ? "show" : "") +
        "'>" +
        ab.map((av) => "• " + av + "<br>").join("") +
        "</pre>"
      : "",
    ah = a6 && a6.action ? a6.action : "",
    aj = a6 && a6.txt ? a6.txt + ag : a8 + ag;
  ab.length && oW.$pop.addClass("fluid");
  if (a7.MgOhF == ah) oW.open(aj, "&#128533;", [], [], true, true);
  else {
    if ("reload" == ah)
      oW.open(
        aj,
        "&#128533;",
        ["Reload"],
        [
          () => {
            gJ(true);
          },
        ],
        true,
      );
    else {
      var ak = [],
        aq = [];
      if (a6 && a6.buttons)
        a6.buttons.forEach(function (av) {
          var Ck = Cj;
          ak.push(av.txt);
          aq.push(av.func);
        });
      else {
        ak = [a9];
        aq = [];
      }
      oW.open(aj, "&#128533;", ak, aq, true);
    }
  }
}
var kC = false,
  kD = false;
function kE() {
  var Cq = yB,
    a6 = {
      sjYqY: ".info-box",
      imuaD: "https://mod.io/u/",
    },
    a7 =
      vP["image/crew.jpg"]?.["dataURL"] ||
      vP["image/crew.png"]?.["dataURL"] ||
      "",
    a8 = "img/nocrew.png",
    a9 = kD ? a8 : a7,
    ab = gP("v"),
    ag = vO.find((ah) => ah.version == ab);
  oY.open({
    name: "popup-modcredit",
    icntype: "action",
    bodyclose: true,
    class: "rollover",
    content:
      "\n      \t<div class='bck-box'>\n      \t\t<div class='img-box'></div>\n      \t\t" +
      (kC
        ? ""
        : "<div class='icn-box'><svg class='svg-box icn-gray spin'><use xlink:href='#ic-loader'></use></svg></div>") +
      "\n      \t</div>\n         <div class='info-box'>\n      \t\t<div class='title'>" +
      px.name +
      "</div>\n            <div class='text'>\n      \t\t\t<div class='present'>An Incredimod by <span class='crewname'>" +
      px.credit.crewname +
      "<div class='icn-box'><svg class='svg-box'><use xlink:href='#ic-modder'></use></svg></div></span></div>\n      \t\t\t<div class='date'>" +
      t2(px.date) +
      "</div>\n      \t\t\t" +
      (ag.modio
        ? "<div class='modurl'><span>" +
          ag.modio.submitted_by.profile_url.replace(a6.imuaD, "") +
          "</span><div class='icn-box'><svg class='svg-box'><use xlink:href='#ic-link'></use></svg></div></div>"
        : "") +
      "\n      \t\t\t<br>\n      \t\t\t<hr><br>\n      \t\t\t<span class='modders-info'>\n\t            \t" +
      (px.credit.process
        ? "<b>Process</b>: " + px.credit.process.join(", ") + "<br>"
        : "") +
      "\n\t            \t" +
      (px.credit.music
        ? "<b>Music</b>: " + px.credit.music.join(", ") + "<br>"
        : "") +
      "\n\t            \t" +
      (px.credit.design
        ? "<b>Design</b>: " + px.credit.design.join(", ") + "<br>"
        : "") +
      "\n\t            \t" +
      (px.credit.animation
        ? "<b>Animation</b>: " + px.credit.animation.join(", ") + "<br>"
        : "") +
      "\n\t            \t" +
      (px.credit.bonus
        ? "<b>Bonus</b>: " + px.credit.bonus.join(", ") + "<br>"
        : "") +
      "\n\t            \t" +
      (px.credit.thanks ? "<b>Thanks</b>: " + px.credit.thanks + "<br>" : "") +
      "\n      \t\t\t</span>\n            </div>\n      \t</div>\n      ",
    onBoxOpenStart: function () {
      var Cv = Cq;
      kC &&
        oY.$popup
          .find(".img-box")
          .css({
            "background-image": "url(" + a9 + ")",
          })
          .addClass("directfade");
    },
    onBoxOpenEnd: function () {
      var Cw = Cq,
        ah = {
          uunIe: function (ak, aq) {
            return ak !== aq;
          },
        };
      oY.$icon.on(j8.down, oY.close);
      oY.$popup.removeClass("rollover");
      oY.$popup.find(".bck-box").on(j8.down, function () {
        var Cx = Cw;
        oY.$popup.hasClass("rollover") || oY.$popup.addClass("rollover");
      });
      oY.$popup.find(a6.sjYqY).on(j8.down, function () {
        var Cy = Cw;
        oY.$popup.hasClass("rollover") && oY.$popup.removeClass("rollover");
      });
      oY.$popup.find(".text .crewname").on(j8.down, function () {
        var Cz = Cw;
        !iQ && (oY.close(), wH());
      });
      oY.$popup.find(".text .modurl").on("click", function () {
        var CA = Cw;
        iQ || gK("https://mod.io/u/" + oY.$popup.find(".modurl span").html());
      });
      if (!kC) {
        var aj = new Image();
        aj.src = a9;
        aj.onload = function () {
          var CB = Cw;
          ah.uunIe("sZNrn", "GIYFl")
            ? ((kC = true),
              oY.$popup.find(".bck-box .icn-box").remove(),
              oY.$popup
                .find(".img-box")
                .css({
                  "background-image": "url(" + a9 + ")",
                })
                .addClass("fade"))
            : ((a8.onDrag = false), a9.removeClass("drag"));
        };
        aj.onerror = function () {
          var CC = Cw;
          kD = true;
          a9 = a8;
          aj.onload();
        };
      }
    },
    onBoxCloseStart: function () {
      var CD = Cq;
      oY.$icon.off();
      oY.$popup.find(".bck-box").off();
      oY.$popup.find(a6.sjYqY).off();
      oY.$popup.find("span.modurl").off();
    },
  });
}
function kF() {
  var CE = yB,
    a6 = {
      KxaDE: function (a7) {
        return a7();
      },
    };
  oW.open(
    lN("pop.stillHere"),
    "&#128564;",
    [lN("bt.sure")],
    [
      function () {
        var CF = CE;
        sN();
        oW.close();
      },
    ],
    true,
    false,
    "dialogStillHere",
  );
}
function kG() {
  var CG = yB,
    a6 = {
      AQGoP: "big",
    };
  oZ.open({
    static: true,
    bckclose: true,
    name: "popup-info",
    class: a6.AQGoP,
  });
}
function kH() {
  var CH = yB;
  p0.open({
    static: true,
    bckclose: true,
    name: "popup-param",
    class: "big",
    onBoxOpenEnd: function () {
      var CI = CH;
      p0.$slide.active();
    },
    onBoxCloseEnd: function () {
      var CJ = CH;
      p0.$slide.desactive();
    },
  });
}
function kI() {
  var CK = yB;
  p1.open({
    static: true,
    bckclose: true,
    name: "popup-switch",
  });
}
function kJ() {
  var CL = yB,
    a6 = {
      llBIo: "txt.tuto1",
    },
    a7 = lN(qz ? "pop.dragDropText" : a6.llBIo);
  oY.open({
    name: "drag-and-drop",
    class: "mini",
    bodyclose: true,
    content:
      "<div class='title'>" +
      lN("pop.dragDropTitle") +
      "</div><div class='text'>" +
      a7 +
      "</div>",
    onBoxOpenStart: function () {
      var CM = CL;
      oY.$popup
        .find(".pop")
        .append(
          "<div id='pointe-box' class='bottom'><div id='pointe'></div></div>",
        );
    },
    onBoxCloseEnd: function () {
      var CN = CL;
      oY.$popup.find("#pointe-box").remove();
      qz || nQ.setItem("popupDragViewed", "viewed");
    },
  });
}
function kK(a6) {
  var CO = yB,
    a7 = {
      ztyww: ".pop .box-bt .bt:last",
    };
  oY.open({
    name: "too-short",
    icntype: "info",
    class: "mini",
    bodyclose: !a6,
    content:
      "\n\t\t\t<div class='title'>" +
      lN("pop.toShortTitle") +
      "</div>\n\t\t\t<div class='text'>" +
      lN("pop.toShortText").split("%{minimum_time}").join(px.recmintime) +
      "</div>\n\t\t\t" +
      (a6
        ? "\n\t\t\t\t<div class='box-bt'>\n\t\t\t\t\t<div class='bt'><div class='bck'><div class='txt'>Stop</div></div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt'><div class='bck'><div class='txt'>Continue</div></div><div class='hitzone'></div>\n\t\t\t\t</div>"
        : "") +
      "\n\t\t\t</div>\n\t\t\t",
    onBoxOpenEnd: () => {
      var CP = CO;
      a6 &&
        (oY.$popup.find(".pop .box-bt .bt:first").one(j8.down, () => {
          var CQ = CP;
          xB(true);
          oY.close();
        }),
        oY.$popup.find(a7.ztyww).one(j8.down, oY.close));
    },
  });
}
function kL() {
  var CR = yB,
    a6 = {
      ChOwI: "pop.bonusPlayingTitle",
    };
  oY.open({
    name: "bonus-playing",
    icntype: "info",
    class: "mini",
    bodyclose: true,
    content:
      "\n\t\t\t<div class='title'>" +
      lN(a6.ChOwI) +
      "</div>\n\t\t\t<div class='text'>" +
      lN("pop.bonusPlayingText") +
      "</div>",
  });
}
function kM() {
  var CS = yB,
    a6 = {
      KRlcL: "mini",
    };
  oY.open({
    name: "find-previous-bonus",
    icntype: "info",
    class: a6.KRlcL,
    bodyclose: true,
    content:
      "\n\t\t\t<div class='title'>" +
      lN("pop.bonusFindPreviousTitle") +
      "</div>\n\t\t\t<div class='text'>" +
      lN("pop.bonusFindPreviousText") +
      "</div>",
  });
}
function kN(a6) {
  var CT = yB,
    a7 = {
      wKkST: ".pop",
    };
  if ((!qA && !qy) || a6) {
    var a8 = "v" + px.version + "-popup-bonus-unlock";
    (hy(nQ.getItem(a8)) || a6) &&
      oY.open({
        name: "bonus-unlocked",
        class: "mini",
        bodyclose: true,
        content:
          "\n\t\t\t\t\t<div class='title'>" +
          lN("pop.bonusUnlockTitle") +
          "</div>\n\t\t\t\t\t<div class='text'>" +
          lN("pop.bonusUnlockText") +
          "</div>\n\t\t\t\t",
        onBoxOpenStart: function () {
          var CU = CT;
          "OOwru" === "ZfRef"
            ? ((ab = "Google Chrome for IOS"), (ag = ah.substring(aj + 6)))
            : (oY.$popup
                .find(a7.wKkST)
                .append(
                  "<div id='pointe-box' class='top'><div id='pointe'></div></div>",
                ),
              kP(1));
        },
        onBoxCloseEnd: function () {
          var CV = CT;
          nQ.setItem(a8, "ok");
          oY.$popup.find("#pointe-box").remove();
        },
      });
  }
}
function kO(a6) {
  var CW = yB;
  if ((!qA && !qy) || a6) {
    var a7 = "v" + px.version + "-popup-bonus-next";
    (hy(nQ.getItem(a7)) || a6) &&
      (qJ && qP(),
      oY.open({
        name: "find-next-bonus",
        class: "mini",
        bodyclose: true,
        content:
          "\n\t\t\t\t\t<div class='title'>" +
          lN("pop.bonusFindNextTitle") +
          "</div>\n\t\t\t\t\t<div class='text'>" +
          lN("pop.bonusFindNextText") +
          "</div>\n\t\t\t\t",
        onBoxOpenStart: function () {
          var CX = CW;
          oY.$popup
            .find(".pop")
            .append("<div id='pointe-box'><div id='pointe'></div></div>");
        },
        onBoxCloseEnd: function () {
          var CY = CW;
          nQ.setItem(a7, "ok");
          oY.$popup.find("#pointe-box").remove();
        },
      }));
  }
}
function kP(a6) {
  var CZ = yB,
    a7 = {
      wjhnC: function (ag, ah) {
        return ag / ah;
      },
      cBYKn: "pointe",
    },
    a8 = document.querySelector("#pop-popup .pop").getBoundingClientRect(),
    a9 = document.querySelector("#bt-bonus-" + a6).getBoundingClientRect(),
    ab = a9.left - a8.left + a7.wjhnC(a9.width, 2);
  ab = (ab = ab < 30 ? 30 : ab) > a8.width - 30 ? a8.width - 30 : ab;
  document.getElementById(a7.cBYKn).style.left = ab + "px";
}
function kQ() {
  var D0 = yB,
    a6 = {
      GljsJ: "DmfRj",
      mZuyJ: "txt.modlistInfo1",
    };
  oY.open({
    name: "popup-modlist-prez",
    icntype: "success",
    bodyclose: false,
    content:
      "\n\t\t\t<div class='text'>" +
      lN(a6.mZuyJ) +
      "</div>\n\t\t\t<div class='box-bt'>\n\t\t\t\t<div class='bt bt-light'><div class='bck'><div class='txt'>" +
      lN("bt.gotit") +
      "</div></div><div class='hitzone'></div></div>\n\t\t\t</div>\n\t\t\t",
    onBoxOpenStart: () => {
      var D1 = D0,
        a7 = {
          peCTr: function (a8) {
            return a8();
          },
        };
      "aqZpc" === "cEiMz"
        ? (ag(), ah(aj, ak), aq())
        : (oY.$popup
            .find(".box .pop .icon .bck .svg-box use")
            .attr("xlink:href", "#ic-mod-down"),
          oY.$popup.find(".box-bt .bt").one(j8.down, oY.close));
    },
    onBoxCloseEnd: () => {
      var D2 = D0;
      "DmfRj" === a6.GljsJ
        ? (oY.$popup
            .find(".box .pop .icon .bck .svg-box use")
            .attr("xlink:href", "#ic-info"),
          oY.$popup.find(".box-bt .bt").off())
        : (a9.init(), (ab = true), ag.xmlOpen());
    },
  });
}
function kR() {
  var D3 = yB,
    a6 = {
      zawza: "popup-mixlist-prez",
    };
  oY.open({
    name: a6.zawza,
    class: "info",
    icntype: "success",
    bodyclose: false,
    content:
      "\n\t\t\t<div class='text'>" +
      lN("txt.latestMixInfo").replace(" 50", " ").split("<br>")[0] +
      "</div>\n\t\t\t<div class='box-bt'>\n\t\t\t\t<div class='bt bt-light'><div class='bck'><div class='txt'>" +
      lN("bt.gotit") +
      "</div></div><div class='hitzone'></div></div>\n\t\t\t</div>\n\t\t\t",
    onBoxOpenStart: () => {
      var D4 = D3;
      "RkbqR" === "RkbqR"
        ? (oY.$popup
            .find(".box .pop .icon .bck .svg-box use")
            .attr("xlink:href", "#ic-mixlist"),
          oY.$popup.find(".box-bt .bt").one(j8.down, oY.close))
        : ((this.xlink = this.$svg.attr("xlink:href")),
          this.$svg.attr("xlink:href", "#ic-loader"));
    },
    onBoxCloseEnd: () => {
      var D5 = D3;
      oY.$popup
        .find(".box .pop .icon .bck .svg-box use")
        .attr("xlink:href", "#ic-mixlist");
      oY.$popup.find(".box-bt .bt").off();
    },
  });
}
function kS() {
  var D6 = yB,
    a6 = {
      vNbQz: function (a8, a9) {
        return a8(a9);
      },
      ckZCD: "record-complete",
    };
  kT = gR();
  var a7 =
    "\n\t\t<div class='bt bt-haut retry'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-reset'></use></svg></div><div class='txt'>" +
    lN("bt.retry") +
    "</div><div class='hitzone'></div></div>\n\t\t<div class='bt bt-haut replay'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-eye'></use></svg></div><div class='txt'>" +
    lN("bt.replay") +
    "</div><div class='hitzone'></div></div>";
  iQ ||
    (a7 +=
      "<div class='bt bt-haut save'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-edit'></use></svg></div><div class='txt'>" +
      lN("bt.save") +
      "</div><div class='hitzone'></div></div>");
  oY.open({
    name: a6.ckZCD,
    icntype: "action",
    content:
      "\n\t\t\t<div class='title'>" +
      lN("pop.recOkTitle") +
      "</div>\n\t\t\t<div class='content'>\n\t\t\t\t<div class='box-bt'>\n\t\t\t\t\t" +
      a7 +
      "\n\t\t\t\t</div>\t\n\t\t\t</div>",
    onBoxOpenEnd: function () {
      var D7 = D6,
        a8 = {
          AhVFM: "%{modname}",
          EbOKg: "%{modcrew}",
          XZGeI: function (a9, ab) {
            return a9(ab);
          },
          sLnmW: function (a9, ab) {
            return a9(ab);
          },
        };
      {
        oY.$icon.on(j8.down, oY.close);
        oY.$popup.find(".bt.replay").on(j8.down, function (ab) {
          var D8 = D7;
          ab.preventDefault();
          gq(kW);
        });
        oY.$popup.find(".bt.share").on(j8.down, function (ab) {
          var D9 = D7;
          ab.preventDefault();
          gq(function () {
            kz(true);
          });
        });
        oY.$popup.find(".bt.download").on(j8.down, function (ab) {
          var Db = D7;
          ab.preventDefault();
          gq(function () {
            var Dg = Db;
            "tvWHk" !== "tvWHk"
              ? a8("mix", "delete_db_error", a9.id)
              : kz(true);
          });
        });
        oY.$popup.find(".bt.retry").on(j8.down, function (ab) {
          ab.preventDefault();
          gq(kV);
        });
        oY.$popup.find(".bt.save").on(j8.down, function (ab) {
          ab.preventDefault();
          gq(kX);
        });
        tq();
      }
    },
    onBoxCloseStart: function () {
      var Dh = D6;
      oY.$icon.off();
      oY.$popup.find(".bt").off();
    },
    onBoxCloseEnd: function () {
      var Dj = D6;
      oY.$icon.off();
      oY.$popup.find(".bt").off();
    },
  });
}
var kT = 0;
function kU() {
  var a6 = {
    dLWss: function (a7, a8) {
      return a7 - a8;
    },
  };
  return a6.dLWss(gR(), kT) > 600;
}
function kV() {
  var Dk = yB,
    a6 = {
      IPHdj: "oJvzN",
    };
  kU() &&
    (oY.close(),
    y6("next", "retry-mix", function () {
      var Dq = Dk;
      "oJvzN" !== a6.IPHdj
        ? a8(a9.target).removeClass("animateFadeIn animateFadeOut")
        : TweenMax.delayedCall(0.2, xy);
    }));
}
function kW() {
  var Dv = yB,
    a6 = {
      ackdH: "replay",
    };
  kU() && (oY.close(), xE(), xF(), yb("mix", a6.ackdH));
}
function kX() {
  kY();
}
function kY() {
  var Dw = yB,
    a6 = {
      Slnio: function (a7, a8) {
        return a7(a8);
      },
      TkURW: "active",
      fNFqO: "#ic-lock",
      eazVl: "xlink:href",
      UYTrP: ".formline:not(.ic-private)",
      FZUjg: "form",
      FjDPe: "save-form",
    };
  oY.open({
    name: a6.FjDPe,
    icntype: "action-back",
    content: function () {
      var Dx = Dw,
        a7 =
          "\n\t\t\t<div class='title'>" +
          lN("pop.formTitle") +
          "</div>\n\t\t\t<div class='content'>\n\t\t\t\t<form action='javascript:void(0)' method='post' target='_self' autocomplete='off'>\n\t\t\t\t\t<div class='formzone'>\n\t\t\t\t\t\t<div class='formline ic-name'><div class='icn-box'><svg class='svg-box'><use xlink:href='#ic-user'></use></svg></div><input type='text' id='input-name' placeholder='" +
          lN("txt.inputName") +
          "' value='" +
          iT.djname +
          "' maxlength='26' autocorrect='off' spellcheck='false'/></div>\n\t\t\t\t\t\t<div class='formline ic-title'><div class='icn-box'><svg class='svg-box'><use xlink:href='#ic-note'></use></svg></div><input type='text' id='input-title' placeholder='" +
          lN("txt.inputTitle") +
          "' value='' maxlength='26' autocorrect='off' spellcheck='false'/></div>\n\t\t\t\t\t\t<div class='formline ic-dedi'><div class='icn-box'><svg class='svg-box'><use xlink:href='#ic-like'></use></svg></div><input type='text' id='input-dedi' placeholder='" +
          lN("txt.dedicatedTo").split("%{name}").join("...") +
          "' value='' maxlength='26' autocorrect='off' spellcheck='false'/></div>";
      return (
        iD ||
          (a7 +=
            "<div class='formline ic-private'>\n\t\t\t\t\t\t\t<div class='icn-box'><svg class='svg-box'><use xlink:href='#ic-eye'></use></svg></div>\n\t\t\t\t\t\t\t<div class='bt-onofftext active'>\n\t\t\t\t\t\t\t\t<div class='slider'></div>\n\t\t\t\t\t\t\t\t<div class='txtbox'>\n\t\t\t\t\t\t\t\t\t<div class='label'>" +
            lN("bt.private") +
            "</div>\n\t\t\t\t\t\t\t\t\t<div class='label'>" +
            lN("bt.public") +
            "</div>\n\t\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t</div>"),
        (a7 +=
          "</div>\n\t\t\t\t\t<div class='btzone'>\n\t\t\t\t\t\t<div class='bt bt-round bt-big valid'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-check'></use></svg></div><div class='hitzone'></div></div>\n\t\t\t\t\t</div>\n\t\t\t\t\t<input type='submit' style='visibility:hidden;position:absolute'/><div class='clear'></div>\n\t\t\t\t</form>\n\t\t\t</div>"),
        iD &&
          (a7 +=
            "<div style='margin-top: 25px; color:#777; font-size:14px; line-height:20px;'>" +
            lN("pop.dontUseName") +
            " &#128521;</div>"),
        a7
      );
    },
    onBoxOpenEnd: function () {
      var Dy = Dw;
      oY.$icon.on(j8.down, kS);
      oY.$popup.find("form").on("submit", function (a9) {
        var Dz = Dy;
        a9.preventDefault();
        gq(l4);
      });
      oY.$popup.find(".bt.valid").on(j8.down, function (a9) {
        var DA = Dy;
        a9.preventDefault();
        gq(l4);
      });
      window.cordova &&
        !jb &&
        (oY.$popup.find(a6.UYTrP).on(j8.down, function (a9) {
          var DB = Dy;
          oY.$popup.find(".formline").off(j8.down);
          mE.add($(this).find(".icn-box"));
        }),
        oY.$popup.find(".formline input").on("focus", function () {
          var DC = Dy;
          oY.$popup.find(".formline input").off("focus");
          mE.reset();
        }));
      if (!iD && !n5()) {
        var a7 = oY.$popup.find(".formline.ic-private .bt-onofftext"),
          a8 = oY.$popup.find(".formline.ic-private svg use");
        a7.on(j8.down, function (a9) {
          var DD = Dy;
          a9.preventDefault();
          a7.hasClass(a6.TkURW)
            ? (a7.removeClass("active"), a8.attr("xlink:href", a6.fNFqO))
            : (a7.addClass("active"), a8.attr(a6.eazVl, "#ic-eye"));
        });
      }
    },
    onBoxCloseStart: function () {
      var DE = Dw;
      oY.$icon.off();
      oY.$popup.find(".bt").off();
      oY.$popup.find(".bt-onofftext").off();
      oY.$popup.find(a6.FZUjg).off();
      oY.$popup.find(".formline").off();
      oY.$popup.find(".formline input").off();
      oY.$popup.find("input").off();
      window.cordova && mW();
    },
  });
}
var kZ,
  l0,
  l1,
  l2,
  l3 = false;
function l4() {
  l5();
}
function l5() {
  var DF = yB,
    a6 = {
      sETNA: function (aB, aC) {
        return aB(aC);
      },
      fRBRA: function (aB) {
        return aB();
      },
      RfYNE: function (aB, aC) {
        return aB(aC);
      },
      qssQR: "bt.ok",
    };
  if (oY.$popup.find(".formzone .formline input").hasClass("focused"));
  else {
    if (!l3) {
      l3 = true;
      tk();
      var a7 =
          iD ||
          n5() ||
          !oY.$popup.find(".formzone .bt-onofftext").hasClass("active"),
        a8 = oY.$popup.find(".formzone #input-name"),
        a9 = oY.$popup.find(".formzone #input-title"),
        ab = oY.$popup.find(".formzone #input-dedi"),
        ag = a8.val().substr(0, 26),
        ah = a9.val().substr(0, 26),
        aj = ab.val().substr(0, 26);
      ag = hh(ag);
      ah = hh(ah);
      aj = hh(aj);
      var ak = {},
        aq = gy.classic,
        av = ag.replace(/ /g, ""),
        aw = ah.replace(/ /g, ""),
        ax = aj.replace(/ /g, "");
      if (aq.test(av) || "" === av || av.length < 2) l6(a8);
      else {
        if (aq.test(aw) || "" === aw || aw.length < 2) l6(a9);
        else {
          if (aq.test(ax) || (ax.length > 0 && ax.length < 2)) l6(ab);
          else {
            oY.$popup.find(".formzone input").blur();
            ak.id = hx();
            ak.mymix = true;
            ak.online = false;
            ak.name = hk(ag);
            ak.title = hk(ah);
            ak.apptitle = px.name;
            ak.dedi = hk(aj);
            ak.version = px.version;
            ak.datedb = gV();
            ak.private = a7 ? 1 : 0;
            ak.nbview = 0;
            ak.nblike = 0;
            ak.xml = hb(qh.getXML());
            if (iR) {
              var ay = vT().find((aB) => aB.version == px.version);
              ak.ismod = true;
              ak.name_id = ay?.["modio"]?.["name_id"];
            }
            var az = oY.$popup.find(".bt.valid");
            mE.add(az);
            qh.setData(ak);
            pB.saveMix(ak);
            uL = ak;
            k5({
              djname: hk(ag),
            });
            delete ug.mymix;
            if (iU && !n5()) {
              y6("next", "save-mix");
              iD
                ? lx(ak, aA, function () {
                    var DG = DF;
                    oW.open(
                      lN("pop.noCoServerText"),
                      lN("pop.noCoServerTitle"),
                      [lN("bt.ok")],
                    );
                    mE.reset();
                    l3 = false;
                    tq();
                  })
                : lx(ak, aA);
            } else {
              if (iD)
                "NcekA" === "JCrdX"
                  ? ag == ah.currentTime
                    ? aj(new ak("audioCtx.currentTime is stuck"))
                    : aq()
                  : (mE.reset(),
                    (l3 = false),
                    tq(),
                    oW.open(
                      lN("pop.noNetworkText"),
                      lN("pop.noNetworkTitle"),
                      [lN(a6.qssQR)],
                      [],
                    ));
              else aA();
            }
          }
        }
      }
    }
  }
  function aA() {
    var DH = DF;
    TweenMax.delayedCall(1, function () {
      var DI = DH;
      mE.reset();
      lk();
    });
  }
}
function l6(a6) {
  var DJ = yB,
    a7 = {
      rzcoD: function (a8, a9) {
        return a8(a9);
      },
    };
  a6.addClass("invalid").one(iF, function (a8) {
    var DK = DJ;
    $(a8.target).removeClass("invalid");
  });
  l3 = false;
  tq();
}
function l7(a6) {
  var DL = yB,
    a7 = {
      hcKsR: "nGRJk",
    };
  if (
    window.cordova &&
    jj &&
    oY.isOpen() &&
    "save-form" == oY.$popup.attr("data-name")
  ) {
    if (a7.hcKsR === "YTJxy") {
      ag();
      ah();
      aj();
      ak && aq();
    } else {
      var a8 = a6.keyboardHeight || 0.7 * document.body.clientHeight;
      (kZ = new l9()).init(a8);
    }
  }
}
function l8() {
  var DM = yB;
  window.cordova &&
    jj &&
    oY.isOpen() &&
    "save-form" == oY.$popup.attr("data-name") &&
    kZ &&
    (kZ.kill(), (kZ = null));
}
function l9() {
  var DN = yB,
    a6 = {
      xohmg: ".bac",
      BciMu: function (ah, aj) {
        return ah - aj;
      },
    },
    a7,
    a8,
    a9;
  this.init = function (ah) {
    var DO = DN;
    a7 = ah;
    a8 = (document.body.clientHeight - a7) / 2;
    (a9 = document.querySelectorAll(
      "#pop-popup[data-name=save-form] input[type=text]",
    )).forEach(function (aj) {
      var DP = DO;
      aj.addEventListener("focus", ab);
      document.activeElement == aj && ag(aj);
    });
    oY.$popup.addClass("VKBopen");
    oY.$popup.find(a6.xohmg).css({
      height: "calc(100% + " + a7 + "px)",
    });
    window.cordova;
  };
  this.kill = function () {
    var DQ = DN;
    a9.forEach(function (ah) {
      var DR = DQ;
      ah.removeEventListener("focus", ab);
    });
    TweenMax.to(oY.$popup, 0, {
      scrollTo: {
        y: 0,
      },
      overwrite: true,
    });
    oY.$popup.removeClass("VKBopen");
    oY.$popup.find(".bac").css({
      height: "100%",
    });
    window.cordova;
  };
  function ab(ah) {
    var DS = DN;
    ag(ah.target);
  }
  function ag(ah) {
    var DT = DN,
      aj = ah.getBoundingClientRect(),
      ak = aj.top,
      aq = aj.height,
      av = Math.round(a6.BciMu(a8, ak + aq / 2));
    TweenMax.to(oY.$popup, 0.3, {
      scrollTo: {
        y: "-=" + av,
      },
      ease: Quad.easeInOut,
      overwrite: true,
    });
  }
}
function lb() {
  var DU = yB,
    a6 = {
      kkGEl: function (a9, ab) {
        return a9(ab);
      },
      KqiNG: function (a9, ab) {
        return a9(ab);
      },
    },
    a7 = "action",
    a8 = j1 && pD ? uK : uL;
  nZ.hasClass("show") || j1 || (a7 = "action-back");
  oY.open({
    name: "convert-mix",
    icntype: a7,
    content:
      "\n\t\t\t<div class='title'>" +
      lN("pop.convertMixTitle") +
      "</div>\n\t\t\t<div class='text'>" +
      lN("pop.convertMixText") +
      "</div>\n\t\t\t<div class='content'>\n\t\t\t\t<div id='convert-loader-box' class='progress-box'><div class='progress-bar'></div></div>\n\t\t\t\t<a class='bt with-icn color download' id='bt-save-file'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-download'></use></svg><div class='txt'>" +
      lN("bt.saveFile") +
      "</div></div><div class='hitzone'></div></a>\n\t\t\t\t<div class='spinner-box spin'><svg class='svg-box col-version'><use xlink:href='#ic-loader'></use></svg></div>\n\t\t\t</div>",
    onBoxOpenEnd: function () {
      var DV = DU;
      oY.$icon.on(j8.down, function () {
        var DW = DV;
        "action" == a7 ? oY.close() : lk();
      });
      hz(a8) && jV()
        ? y2(a8, oY.$popup)
        : kB({
            error: "converter mix",
          });
    },
    onBoxCloseStart: function () {
      var DX = DU;
      oY.$icon.off();
      y1();
    },
  });
}
function lg(a6) {
  var DY = yB;
  oY.open({
    name: "download-mod",
    icntype: "action",
    content:
      "\n\t\t\t<div class='title'>" +
      (a6 ? "Mod update" : "Mod install") +
      "</div>\n\t\t\t<div class='text'>Downloading ZIP</div>\n\t\t\t<div class='content'>\n\t\t\t\t<div class='modicon'></div>\n\t\t\t\t<div class='progress-box show'><div class='progress-bar'></div></div>\n\t\t\t\t<div class='box-bt'>\n\t\t\t\t\t<div class='bt with-icn color uninstallmod'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-mod-delete'></use></svg><div class='txt'>Remove</div></div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt with-icn color goplaymod'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-play'></use></svg><div class='txt'>Play</div></div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt with-icn color gomodlist'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-download'></use></svg><div class='txt'>Imported</div></div><div class='hitzone'></div></div>\n\t\t\t\t</div>\n\t\t\t</div>",
    onBoxOpenEnd: function () {
      var DZ = DY;
      "YZuQw" !== "UuTus"
        ? oY.$icon.on(j8.down, () => {
            var E0 = DZ;
            oY.close();
            wT();
          })
        : ab && (ak.clear(), aq.context.putImageData(av, 0, 0));
    },
    onBoxCloseStart: function () {
      oY.$icon.off();
      wT();
    },
  });
}
function lh(a6, a7) {
  var E1 = yB;
  oY &&
    oY.isOpen() &&
    "download-mod" === oY.getName() &&
    (oY.$container.find(".text").html(a6),
    oY.$container.find(".progress-bar").css({
      width: a7 + "%",
    }));
}
function lj(a6, a7) {
  var E2 = yB,
    a8 = {
      hcKcf: "modbox",
      bbCMg: function (ah, aj) {
        return ah(aj);
      },
      OHanB: "opacity",
      AHZHL: "visibility",
      dvcAS: ".content .bt.gomodlist",
    };
  if (oY && oY.isOpen() && "download-mod" === oY.getName()) {
    var a9 = a6,
      ab = a9?.["icon"] || "",
      ag = a9?.["name"] || "Default name";
    oY.$container.find(".title").html(ag);
    oY.$container
      .find(".text")
      .html(
        (a7 ? "Successfully updated" : "Successfully installed") + "&nbsp;🥳",
      );
    oY.$container
      .find(".content .modicon")
      .css({
        "background-image": "url(" + ab + ")",
      })
      .addClass("show");
    oY.$container.find(".content .progress-box").hide();
    p0.isOpen() &&
      (oY.$container.find(".content .bt.goplaymod").hide(),
      oY.$container
        .find(".content .bt.gomodlist")
        .addClass("enabled")
        .on(j8.down, () => {
          var E3 = E2;
          p0.close();
          oY.close();
          o0.isOpen() ? uj(a8.hcKcf) : vW("modbox");
        }),
      oY.$container
        .find(".content .bt.uninstallmod")
        .addClass("enabled")
        .on(j8.down, async () => {
          var E4 = E2,
            ah = {
              KMFvO: ".pagebox#box-modio .tab-filter #bt-filter-all",
            };
          try {
            tk();
            mE.add($(this));
            await ww(a9.version);
            o0 && o0.isOpen() && wg();
            mE.reset();
            oY.close();
            tq();
          } catch (aj) {
            "KsqGc" !== "KsqGc"
              ? (ag
                  .find(".pagebox#box-modio .tab-filter #bt-filter-best")
                  .show(),
                ah.find(ah.KMFvO).show(),
                aj
                  .find(".pagebox#box-modio .tab-filter #bt-filter-count")
                  .show(),
                ak
                  .find(".pagebox#box-modio .tab-filter #bt-filter-installed")
                  .show(),
                aq
                  .find(".pagebox#box-modio .tab-filter .bt-back-to-list")
                  .hide())
              : (oY.close(),
                kB({
                  error: aj.explainError || aj.message || aj,
                }));
          }
        }));
    if (o0.isOpen()) {
      {
        oY.$container.find(".content .bt.uninstallmod").hide();
        oY.$container.find(a8.dvcAS).hide();
        oY.$container
          .find(".content .bt.goplaymod")
          .addClass("enabled")
          .on(j8.down, () => {
            var E5 = E2,
              ah = {
                toRDj: function (aj, ak) {
                  return aj - ak;
                },
                AsAiA: " svg",
              };
            {
              tk();
              nX.removeClass("white");
              hE(nX, "fadeIn", a8.OHanB, () => {
                var E6 = E5;
                gH("app." + iC + "?v=" + a9.version);
              });
            }
          });
      }
    }
  }
}
function lk() {
  var E7 = yB;
  l3 = false;
  oY.open({
    name: "mix-saved",
    icntype: "action",
    content: function () {
      var E8 = E7,
        a6 = iD
          ? lN("pop.shareMixSaved")
          : lN("pop.shareMixSavedPlaylist") +
            "<br>" +
            lN("pop.shareShareTop50");
      a6 = 1 == uL.private || iR ? a6.split("<br>")[0] : a6;
      var a7 = "";
      return (
        j1 ||
          iR ||
          (a7 +=
            "<div class='bt bt-haut link'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-link'></use></svg></div><div class='txt'>" +
            lN("bt.link") +
            "</div><div class='hitzone'></div></div>"),
        j1 ||
          iR ||
          j0 ||
          (a7 +=
            "<div class='bt bt-haut share color-blue'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-share'></use></svg></div><div class='txt'>" +
            lN("bt.share") +
            "</div><div class='hitzone'></div></div>"),
        jV() &&
          (a7 +=
            "<div class='bt bt-haut download hoverLocked'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-download'></use></svg></div><div class='txt'>MP3</div><div class='ic-locked'><svg class='svg-box'><use xlink:href='#ic-lock'></use></svg></div><div class='hitzone'></div></div>"),
        iQ ||
          (a7 +=
            "<div class='bt bt-haut mixlist color'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-mixlist'></use></svg></div><div class='txt'>" +
            lN("bt.myMix") +
            "</div><div class='hitzone'></div></div>"),
        "\n\t\t\t\t<div class='title'>" +
          lN("pop.shareTitle") +
          "</div>\n\t\t\t\t<div class='text'>" +
          a6 +
          "</div>\n\t\t\t\t<div class='content'><div class='box-bt'>" +
          a7 +
          "</div></div>"
      );
    },
    onBoxOpenEnd: function () {
      var E9 = E7;
      oY.$icon.on(j8.down, oY.close);
      oY.$popup.find(".bt.link").length &&
        oY.$popup.find(".bt.link").on(j8.down, function (a6) {
          var a7 = $(this);
          gq(function () {
            lz(a7);
          });
        });
      oY.$popup.find(".bt.mixlist").length &&
        (iD && j1
          ? oY.$popup.find(".bt.mixlist").on(j8.down, function (a6) {
              gx("clickBtMixlist");
            })
          : oY.$popup.find(".bt.mixlist").on(j8.down, function (a6) {
              gq(lA);
            }));
      oY.$popup.find(".bt.download").length &&
        (iD && !j1
          ? oY.$popup.find(".bt.download").on(j8.down, function (a6) {
              ky(a6, true);
            })
          : iD && j1
            ? oY.$popup.find(".bt.download").on(j8.down, function () {
                var Eb = E9;
                gx("exportMP3");
              })
            : oY.$popup.find(".bt.download").on(j8.down, function () {
                gq(lb);
              }));
      oY.$popup.find(".bt.share").on(j8.down, function (a6) {
        var a7 = $(this);
        gq(function () {
          ly(a7);
        });
      });
      tq();
    },
    onBoxCloseStart: function () {
      var Eg = E7;
      oY.$icon.off();
      oY.$popup.find(".bt").off();
    },
    onCloseComplete: function () {
      uL = {};
    },
  });
}
function lq() {
  var Eh = yB,
    a6 = {
      REZeS: function (a9, ab, ag) {
        return a9(ab, ag);
      },
      MKWdt: function (a9, ab) {
        return a9 == ab;
      },
    },
    a7 = vQ ? "mod" : "mix",
    a8 = (nZ && nZ.isOpen()) || "mod" == a7 ? "action" : "action-back";
  oY.open({
    name: "global-share",
    icntype: a8,
    class: pD ? "mini" : "",
    content:
      "\n\t\t\t<div class='title'>" +
      lN("bt.share") +
      "</div>\n\t\t\t<div class='content'>\n\t\t\t\t<div class='box-bt'>\n\t\t\t\t\t<div class='bt bt-haut mail'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-mail'></use></svg></div><div class='txt'>Mail</div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt bt-haut color-facebook'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-facebook'></use></svg></div><div class='txt'>Facebook</div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt bt-haut color-twitter color'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-twitter'></use></svg></div><div class='txt'>Twitter</div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt bt-haut link color'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-link'></use></svg></div><div class='txt'>" +
      lN("bt.link") +
      "</div><div class='hitzone'></div></div>\n\t\t\t\t</div>\n\t\t\t</div>",
    onBoxOpenEnd: function () {
      var Ek = Eh,
        a9 = {
          DUDfB: function (ab, ag, ah) {
            var Ej = a5;
            return ab(ag, ah);
          },
          WCpLo: function (ab, ag) {
            return ab(ag);
          },
          wjYYv: "clipboard",
        };
      oY.$popup.find(".bt.mail").on("click", function (ab) {
        var Eq = Ek;
        ab.preventDefault();
        gq(function () {
          var Ev = Eq;
          a9.DUDfB(lC, a7, "mail");
        });
      });
      oY.$popup.find(".bt.color-facebook").on("click", function (ab) {
        var Ew = Ek;
        ab.preventDefault();
        gq(function () {
          var Ex = Ew;
          lC(a7, "facebook");
        });
      });
      oY.$popup.find(".bt.color-twitter").on("click", function (ab) {
        var Ey = Ek;
        ab.preventDefault();
        gq(function () {
          var Ez = Ey;
          "mMySs" === "mMySs"
            ? lC(a7, "twitter")
            : (a8.addClass("animate"), a9());
        });
      });
      oY.$popup.find(".bt.link").on("click", function (ab) {
        var EA = Ek;
        "BEUob" === "FGWfX"
          ? ((a8.onended = a9), 0)
          : (ab.preventDefault(),
            gq(function () {
              var EB = EA;
              lC(a7, a9.wjYYv);
            }));
      });
      a6.MKWdt("action", a8)
        ? oY.$icon.on(j8.down, function () {
            var EC = Ek;
            oY.close();
            vQ = null;
          })
        : oY.$icon.on(j8.down, lk);
      tq();
    },
    onBoxCloseStart: function () {
      var ED = Eh;
      oY.$icon.off();
      oY.$popup.find(".bt").off();
    },
    onBoxCloseEnd: function () {
      var EE = Eh;
      mE.reset();
    },
  });
}
function lv() {
  var EF = yB;
  oY.open({
    name: "email-form",
    icntype: "action-back",
    class: pD ? "mini" : "",
    content:
      "\n\t\t\t<div class='title'>" +
      lN("pop.formEmailTitle") +
      '</div>\n\t\t\t<div class=\'content\'>\n\t\t\t\t<form action=\'javascript:void(0)\' method=\'post\' target=\'_self\' autocomplete=\'off\'>\n\t\t\t\t\t<div class=\'formzone\'>\n\t\t\t\t \t\t<div class="formline ic-name"><div class="icn-box"><svg class="svg-box"><use xlink:href="#ic-user"></use></svg></div><input type="text" id="input-name" placeholder="' +
      lN("txt.inputEmailSender") +
      '" value="' +
      (hz(iT.djname) ? iT.djname : "") +
      "\" maxlength=\"26\" autocorrect=\"off\" spellcheck=\"false\"/></div>\n\t\t\t\t\t\t<div class='formline ic-email'><div class='icn-box'><svg class='svg-box'><use xlink:href='#ic-at'></use></svg></div><input type='email' id='input-email' placeholder='" +
      lN("txt.inputEmailRecipient") +
      "' value='' maxlength='254' autocorrect='off' spellcheck='false'/></div>\n\t\t\t\t\t</div>\n\t\t\t\t\t<div class='btzone'>\n\t\t\t\t\t\t<div class='bt bt-round bt-big valid'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-check'></use></svg></div><div class='hitzone'></div></div>\n\t\t\t\t\t</div>\n\t\t\t\t\t<input type='submit' style='visibility:hidden;position:absolute'/><div class='clear'></div>\n\t\t\t\t</form>\n\t\t\t</div>",
    onBoxOpenEnd: function () {
      var EG = EF;
      oY.$icon.on(j8.down, lq);
      oY.$popup.find("form").on("submit", function (a6) {
        var EH = EG;
        a6.preventDefault();
        gq(lw);
      });
      oY.$popup.find(".bt.valid").on(j8.down, function (a6) {
        var EI = EG;
        a6.preventDefault();
        gq(lw);
      });
    },
    onBoxCloseStart: function () {
      var EJ = EF;
      oY.$icon.off();
      oY.$popup.find("form").off();
      oY.$popup.find(".bt.valid").off();
      mW();
    },
    onBoxCloseEnd: function () {
      l3 = false;
    },
  });
}
function lw() {
  var EK = yB,
    a6 = {
      wvFqR: "success",
      vclme: function (aq, av) {
        return aq(av);
      },
    };
  if (!oY.$popup.find(".formzone .formline input").hasClass("focused") && !l3) {
    l3 = true;
    tk();
    var a7 = oY.$popup.find(".formzone #input-name"),
      a8 = oY.$popup.find(".formzone #input-email"),
      a9 = a7.val().substr(0, 26),
      ab = a8.val().substr(0, 254);
    a9 = hh(a9, a7);
    ab = hb(ab);
    var ag = a9.split(" ").join(""),
      ah = ab.toLowerCase();
    if ("" == ag || gy.classic.test(ag)) l6(a7);
    else {
      if ("" != ah && gy.email.test(ah)) {
        oY.$popup.find(".formzone input").blur();
        mW();
        var aj = oY.$popup.find(".bt.valid");
        mE.add(aj);
        if (iU) {
          var ak = {};
          ak.expediteur = a9;
          ak.email = ab;
          ak.type = vQ ? "invitation" : "composition";
          ak.djName = vQ ? vQ.crew : uL.name;
          ak.title = vQ ? vQ.name : uL.title;
          ak.url = vQ ? iM + "mod/share/" + vQ.slug : iM + "mix/" + uL.id;
          ak.src = window.electron
            ? "electron"
            : window.cordova
              ? "cordova"
              : "browser";
          ak.lang = l2.split("-")[0];
          vQ && (ak.mod = vQ);
          $.ajax({
            type: "POST",
            url: iM + "ph4/api.php?q=mail",
            data: ak,
            dataType: "json",
            crossdomain: true,
            success: function (aq) {
              var EL = EK;
              kg(aq);
              "success" == aq.state
                ? (mE.reset(),
                  aj.addClass(a6.wvFqR),
                  TweenMax.delayedCall(0.6, function () {
                    tq();
                    lq();
                  }))
                : (oW.open(
                    lN("pop.shareErrorText"),
                    lN("pop.shareErrorTitle"),
                    [lN("bt.ok")],
                    [],
                  ),
                  mE.reset(),
                  (l3 = false),
                  tq());
            },
            error: function (aq) {
              var EM = EK;
              l3 = false;
              oW.open(
                lN("pop.shareErrorText"),
                lN("pop.shareErrorTitle"),
                [lN("bt.ok")],
                [],
              );
              mE.reset();
              tq();
            },
          });
        } else {
          l3 = false;
          oW.open(
            lN("pop.noNetworkText"),
            lN("pop.noNetworkTitle"),
            [lN("bt.ok")],
            [],
          );
          mE.reset();
          tq();
        }
      } else l6(a8);
    }
  }
}
async function lx(a6, a7, a8) {
  var EN = yB,
    a9 = {
      ZymXm: "json",
    },
    ab = a8 || a7,
    ag = {
      ...k7(),
      ...jL(),
    };
  ag.mix = a6;
  var ah = iM + "ph4/api.php?q=mix-save";
  $.ajax({
    type: "POST",
    url: ah,
    data: ag,
    dataType: a9.ZymXm,
    crossdomain: true,
    success: function (aj) {
      var EO = EN;
      kg(aj);
      if ("success" == aj.state) {
        delete ug.latest;
        var av,
          aw = a6.id;
        pB.deleteMix("mix-" + aw);
        av = pB.deleteMix("fav-" + aw);
        var ax = aj.mix;
        ax.id = parseInt(ax.id);
        ax.online = true;
        ax.mymix = true;
        pB.saveMix(ax);
        av && pB.saveMix(ax, true);
        uL = ax;
        a7 && a7();
      } else {
        ab && ab();
        yb("mix", "save_db_failed");
      }
    },
    error: function (aj) {
      ab && ab();
    },
  });
}
function ly(a6) {
  var EP = yB,
    a7 = {
      VZRMa: "global",
    };
  lB(a7.VZRMa, a6 || $(this));
}
function lz(a6) {
  var EQ = yB;
  lB("clipboard", a6 || $(this));
}
function lA() {
  var ER = yB,
    a6 = {
      QnXZt: "mixlist",
    };
  q5(function () {
    uP(a6.QnXZt, true, true);
  });
}
function lB(a6, a7) {
  var ES = yB,
    a8 = {
      eLWVJ: function (ab) {
        return ab();
      },
      pmrxG: function (ab, ag) {
        return ab + ag;
      },
    };
  tk();
  mE.add(a7);
  if (iU)
    true === uL.mymix
      ? uL.online
        ? lC("mix", a6)
        : lx(
            uL,
            function () {
              var ET = ES;
              nZ.$scrollbox
                .find(".line[data-key='mix-" + uL.id + "']")
                .removeClass("isoffline");
              lC("mix", a6);
            },
            function (ab) {
              var EU = ES;
              oW.open(
                lN("pop.noCoServerText"),
                lN("pop.noCoServerTitle"),
                [lN("bt.ok")],
                [],
              );
              mE.reset();
              tq();
            },
          )
      : lC("mix", a6);
  else {
    var a9 = nZ.hasClass("show")
      ? lN("pop.noCoShareText")
      : a8.pmrxG(lN("pop.noCoShareText") + " ", lN("pop.noCoShareText2"));
    oW.open(a9, lN("pop.noNetworkTitle"), [lN("bt.ok")], []);
    mE.reset();
    tq();
  }
}
function lC(a6, a7, a8) {
  var EV = yB,
    a9 = {
      scyhY: function (aE) {
        return aE();
      },
      JeZGx: function (aE, aF) {
        return aE(aF);
      },
      mkxWN: "0|4|2|1|3",
      xaasg: function (aE, aF) {
        return aE !== aF;
      },
      Mvmdn: "pop.shareShareTop50",
      EpDiv: "dialog-clipboard",
      Mcoth: "fluid",
      spzPM: "global",
      vXKgz: function (aE) {
        return aE();
      },
    };
  if (
    null == a8 &&
    window.cordova &&
    window.plugins &&
    window.plugins.socialsharing
  )
    return (TweenMax.delayedCall(0.5, lC, [a6, a7, true]), false);
  var ab = lN("pop.shareSubject"),
    ag = "",
    ah = "",
    aj = "",
    ak = "#incredibox";
  if ("mix" == a6) {
    var aq = a9.mkxWN.split("|"),
      av = 0;
    ag = iM + "mix/" + uL.id;
    urlImageHD = iR
      ? vT().find((aE) => aE.version == px.version).modio.logo.thumb_640x360
      : iM + "img/share/share-v" + px.version + "-en@2x.png";
    urlImage = iR
      ? urlImageHD
      : iM + "img/share/share-v" + px.version + "-en.png";
    ah = lN("pop.sharePresentMix")
      .split("%{name}")
      .join(uL.name)
      .split("%{title}")
      .join(uL.title);
    aj = lN("pop.shareTextBeCool");
  } else {
    if ("mod" != a6) return (aD("_w"), false);
    ag = iM + "mod/share/" + vQ.slug;
    urlImageHD = iR
      ? vT().find((aE) => aE.version == px.version).modio.logo.thumb_640x360
      : iM + "img/share/share-v" + px.version + "-en@2x.png";
    urlImage = urlImageHD;
    ah = lN("pop.sharePresentMod")
      .split("%{modname}")
      .join(vQ.name)
      .split("%{modcrew}")
      .join(vQ.crew);
    aj = lN("pop.shareLoveIt");
    ak += " #incredimods";
  }
  var aw =
      ah +
      "\n" +
      ag +
      "\n\n" +
      aj +
      "\n\n---------------------------\n\nDownload the app: https://www.incredibox.com/info/store",
    ax = aj + " " + ak,
    ay = ah + " " + aj + " " + ak,
    az =
      "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(ag),
    aA =
      "https://twitter.com/intent/tweet?text=" +
      encodeURIComponent(ax) +
      "&url=" +
      encodeURIComponent(ag) +
      "&hashtags=musicApp,beatbox,pumpItUp&related=incredibox_%3AThe%20Incredibox%20official%20Twitter%20account!";
  switch (a7) {
    case "mail":
      window.cordova && window.plugins && window.plugins.socialsharing
        ? window.plugins.socialsharing.shareViaEmail(
            aw,
            ab,
            null,
            null,
            null,
            [urlImage],
            aC,
            aD,
          )
        : lv();
      mE.reset();
      break;
    case "facebook":
      window.electron ? gK(az) : gM(az, 560, 350, true);
      mE.reset();
      break;
    case "twitter":
      window.electron ? gK(aA) : gM(aA, 560, 350, true);
      mE.reset();
      break;
    case "clipboard":
      if (!jb && window.cordova && cordova.plugins && cordova.plugins.clipboard)
        cordova.plugins.clipboard.copy(
          ag,
          function () {
            var EW = EV;
            oW.open(
              "" +
                lN("pop.shareClipboard") +
                (uL?.["mymix"] ? "<br>" + lN("pop.shareShareTop50") : ""),
              lN("pop.infoTitle"),
              [lN("bt.ok")],
              [],
              false,
              false,
              "dialog-clipboard",
            );
            aC();
            tq();
          },
          aD,
        );
      else {
        if (a9.xaasg("mBvNq", "mBvNq"))
          try {
            ak = aq.context.getImageData(0, 0, av.div.width, aw.div.height);
          } catch (aF) {}
        else {
          var aB =
            "<div class='formline'><div class='selectarea'>" +
            ag.replace("https://www.", "") +
            "</div></div>" +
            (uL?.["mymix"] ? "" + lN(a9.Mvmdn) : "");
          oW.open(aB, lN("bt.link"), [lN("bt.ok")], [], false, false, a9.EpDiv);
          oW.$pop.addClass(a9.Mcoth);
          aC();
          tq();
        }
      }
      break;
    case a9.spzPM:
      window.plugins && window.plugins.socialsharing
        ? (window.plugins.socialsharing.shareWithOptions(
            {
              message: ay,
              subject: ab,
              url: ag,
              files: [urlImageHD],
            },
            (aF) => {},
            (aF) => {
              aD(aF);
            },
          ),
          aC())
        : (lq(), mE.reset());
      break;
    case "download":
      gK(ag.replace("/mix/", "/file/"));
      aC();
  }
  function aC(aG) {
    var EX = EV;
    mE.reset();
    tq();
  }
  function aD(aG) {
    var EY = EV;
    kB({
      txt: lN("pop.shareErrorText"),
      error: aG,
    });
    mE.reset();
    tq();
  }
}
function lD(a6) {
  var EZ = yB,
    a7 = {
      fQfBN: " (iOS on Mac)",
      JaZJh: " - ",
      MLDHC: function (ah, aj) {
        return ah(aj);
      },
      RYIMU: function (ah, aj) {
        return ah + aj;
      },
    },
    a8 = "feedback@incredibox.com",
    a9 = a6 ? "Mod bug report" : "App feedback",
    ab = a6 ? "" + a6 : "";
  ab += "<br><br>----------";
  window.cordova
    ? (a9 +=
        " - " +
        (k9[device.model] || device.model) +
        " " +
        device.platform +
        " " +
        device.version +
        (jb ? a7.fQfBN : ""))
    : (a9 += a7.JaZJh + iS.deviceModel + " " + iS.osName + " " + iS.osVersion);
  ab += "<br>Store : " + iL.store;
  ab +=
    "<br>From : " +
    hk(iL.platform) +
    " - " +
    iL.version +
    "\n\t\t\t\t\t" +
    (p2 ? "<br>Version : " + px.name + " - " + px.version : "") +
    "\n\t\t\t\t\t<br>DJ : " +
    iT.djname +
    " - " +
    iS.uuid +
    " - " +
    iT.guid +
    (j6 ? " - " + device.serial : "") +
    "\n\t\t\t\t\t<br>Lang : " +
    iT.lang +
    " (" +
    l2 +
    ")\n\t\t\t\t\t<br>Device : " +
    iS.deviceModel +
    " - " +
    document.body.clientWidth +
    "x" +
    document.body.clientHeight +
    " - " +
    (window.devicePixelRatio || 1) +
    "\n\t\t\t\t\t<br>System : " +
    iS.osName +
    " - " +
    iS.osVersion +
    (jb ? " - iOS on Mac" : "") +
    "\n\t\t\t\t\t<br>WV : " +
    iS.browserFullVersion +
    "\n\t\t\t\t\t<br>Anime " +
    jy +
    " - Density " +
    2 +
    "\n\t\t\t\t\t" +
    (p2 ? "<br>Format : " + px.format.join(" | ") : "") +
    "\n\t\t\t\t\t<br>Evt : " +
    j8.down +
    "\n\t\t\t\t\t<br>SPR : " +
    (window.audioCtx && window.audioCtx.sampleRate ? sQ.sampleRate : "") +
    " - " +
    (window.audioCtx && window.audioCtx.baseLatency ? sQ.baseLatency : "");
  if (window.cordova && window.plugins && window.plugins.socialsharing) {
    ab +=
      "<br>----------\n\t\t\t\t\t<br>App.device : " +
      (k9[device.model] || device.model) +
      " - " +
      device.manufacturer +
      "\n\t\t\t\t\t<br>App.system : " +
      device.platform +
      " - " +
      device.version;
    window.plugins.socialsharing.shareViaEmail(
      "<br><br><br><i>" + ab + "</i>",
      a9,
      a8,
      null,
      null,
      [],
      () => {},
      (ah) => {
        var F0 = EZ;
        kB({
          txt: lN("pop.shareErrorText"),
          errors: [ah],
        });
      },
    );
  } else {
    ab = (ab = hb(ab)).replace(/<br>/g, "\r\n");
    var ag =
      a7.RYIMU("mailto:", a8) +
      "?subject=" +
      a9 +
      "&body=" +
      encodeURIComponent(ab);
    window.electron ? electron.ipc.openURL(ag) : (window.location.href = ag);
  }
}
function lE(a6, a7) {
  var F1 = yB,
    a8 = a6 || vO.find((a9) => a9.version == px.version).modio;
  a8 && a8?.["profile_url"] && gK(a8?.["profile_url"]);
  oW && oW.close();
}
var lF = {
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
function lG() {
  var F2 = yB,
    a6 = {
      KAVue: "#pop-language .box-lang",
    };
  l2 = l1 = "en-US";
  var a7 = "";
  for (var a8 in lF) {
    a7 +=
      '<div class="bt bt-soft" id="bt-lang-' +
      a8 +
      '"><div class="bck"><div class="txt">' +
      lF[a8] +
      '</div></div><div class="hitzone"></div></div>';
  }
  $(a6.KAVue).append(a7);
}
function lH(a6) {
  var F3 = yB,
    a7 = {
      hgwHx: "en-US",
      lRtYL: function (a9, ab) {
        return a9 > ab;
      },
      tadmF: "fr-",
      yYDJX: "it-",
      LJwRA: "zh-tw",
      tfSFO: function (a9, ab) {
        return a9 == ab;
      },
      oCdZh: "pt-BR",
    },
    a8 = a6.toLowerCase();
  return a8.indexOf("en-") > -1
    ? a7.hgwHx
    : a8.indexOf("pt-") > -1
      ? "pt-BR"
      : a7.lRtYL(a8.indexOf(a7.tadmF), -1)
        ? "fr"
        : a8.indexOf("es-") > -1
          ? "es"
          : a8.indexOf(a7.yYDJX) > -1
            ? "it"
            : a8.indexOf("de-") > -1
              ? "de"
              : a8.indexOf("cn") > -1
                ? "zh-CN"
                : "zh-hant" == a8 || "zh-hk" == a8 || a7.LJwRA == a8
                  ? "zh-TW"
                  : "zh-hans" == a8 || a7.tfSFO("zh-cn", a8)
                    ? "zh-CN"
                    : "en" == a8
                      ? "en-US"
                      : "pt" == a8
                        ? a7.oCdZh
                        : "zh" == a8
                          ? "zh-CN"
                          : "hi" == a8
                            ? "hi-IN"
                            : "nb" == a8 || "nn" == a8
                              ? "no"
                              : a6;
}
function lI() {}
function lJ() {
  var F4 = yB,
    a6 = {
      IprlX: function (ab, ag) {
        return ab(ag);
      },
      ZClkV: "#pop-info #pop-credit #team-faces .face:eq(2) .text",
      NltjX: function (ab, ag) {
        return ab + ag;
      },
      kYcxO: function (ab, ag) {
        return ab(ag);
      },
      lgqsQ: function (ab, ag) {
        return ab(ag);
      },
      IuKAh: function (ab, ag) {
        return ab(ag);
      },
      ZDhOi: "#pop-param #pop-setting #param-recover .label",
      PLkXD: function (ab, ag) {
        return ab(ag);
      },
      zORNg: "#mixlist .tab#tab-search .txt",
      EDdox: "#mixlist .tab-filter #bt-dedi .txt",
      Tzzjx: "#mixlist .tab-filter #bt-day .txt",
      bszXc: "#mixlist .scroll:not(#list-mymix) .infoListmix",
      zLYNb: "#page-splash #sp-baseline",
    },
    a7 = l0.trad;
  $("#pop-param .tab#tab-tuto .txt").html(a7.bt.tuto);
  $("#pop-param #bloc-tuto1 .txt span").html(a7.txt.tuto1);
  $("#pop-param #bloc-tuto2 .txt span").html(a7.txt.tuto2);
  $("#pop-param #bloc-tuto3 .txt span").html(a7.txt.tuto3);
  $("#pop-param #bloc-tuto4 .txt span").html(a7.txt.tuto4);
  $("#pop-param #bloc-tuto5 .txt span").html(a7.txt.tuto5);
  $("#pop-info .tab#tab-credit .txt").html(a7.bt.credit);
  $("#pop-info #pop-credit #copy").html(a7.txt.copyright);
  var a8 = a7.txt.team.split("<br>");
  $("#pop-info #pop-credit #team-faces .face:eq(0) .text").html(
    "Allan<br><span>" + a8[0] + "</span>",
  );
  $("#pop-info #pop-credit #team-faces .face:eq(1) .text").html(
    "Romain<br><span>" + a8[1] + "</span>",
  );
  $(a6.ZClkV).html(a6.NltjX("Paul<br><span>" + a8[2], "</span>"));
  $("#pop-info #pop-follow .title").html(a7.txt.stayTuned);
  $("#pop-info #pop-follow #bt-feedback .txt").html(a7.bt.feedback);
  $("#pop-info #pop-follow #bt-rating .txt").html(a7.bt.rate);
  $("#pop-info #pop-follow #bt-privacy .txt").html(a7.bt.privacy);
  $("#pop-info #pop-follow #bt-faq .txt").html(a7.bt.faq);
  $("#pop-info #pop-follow .title").html(a7.bt.git);
  $("#pop-info .tab#tab-follow .txt").html(a7.bt.links);
  $("#pop-info .tab#tab-merch .txt").html(a7.bt.merch);
  $("#pop-info #pop-merch .title#shop").html(a7.txt.visitShop);
  $("#pop-info #pop-merch #shop-apparel .bt .txt").html(a7.bt.apparel);
  $("#pop-info #pop-merch #shop-album .bt .txt").html(a7.bt.cdvinyl);
  $("#pop-param .tab#tab-language .txt").html(a7.txt.language);
  $("#pop-param .tab#tab-setting .txt").html(a7.bt.param);
  $("#pop-param #pop-setting #param-dark .label").html(a7.txt.modeDark);
  $("#pop-param #pop-setting #param-safe .label").html(a7.txt.modeSafe);
  $("#pop-param #pop-setting #param-reset .label").html(a7.txt.resetBonus);
  $("#pop-param #pop-setting #param-reset .bt .txt").html(a7.bt.reset);
  $(a6.ZDhOi).html(a7.txt.recoverAllMix);
  $("#pop-param #pop-setting #param-recover .bt .txt").html(a7.bt.recover);
  $(".biglist form input[type=text]").attr("placeholder", a7.bt.search);
  $(".biglist form input[type=text]").val("");
  vh = "";
  vA();
  if (p2) {
    iR
      ? $("#home #box-version .txt").html(
          "INCREDIMOD by <span>" + px.credit.crewname + "</span>",
        )
      : $("#home #box-version .txt").html(
          "INCREDIBOX <span>V" + px.version + "</span>",
        );
    $("#home #box-title .txt").html(px.name);
    $("#mixlist .tab#tab-latest .txt").html(a7.bt.latest);
    $("#mixlist .tab#tab-top50 .txt").html(a7.bt.top50);
    $(a6.zORNg).html(a7.bt.search);
    $("#mixlist .tab#tab-mixlist .txt").html(a7.bt.myMix);
    $("#mixlist .tab-filter #bt-name .txt").html(a7.bt.djname);
    $("#mixlist .tab-filter #bt-title .txt").html(a7.bt.mixtitle);
    $(a6.EDdox).html(a7.txt.dedicatedTo.split("%{name}").join(""));
    $("#mixlist .tab-filter #bt-mymix .txt").html(a7.bt.myMix);
    $("#mixlist .tab-filter #bt-myfav .txt").html(a7.bt.myFav);
    $(a6.Tzzjx).html(a7.bt.day);
    $("#mixlist .tab-filter #bt-week .txt").html(a7.bt.week);
    $("#mixlist .tab-filter #bt-month .txt").html(a7.bt.month);
    $("#mixlist .tab-filter #bt-year .txt").html(a7.bt.year);
    $(a6.bszXc).html(a7.txt.top50Info);
    uN.totalNbMix > 0
      ? $("#mixlist #latestbox .boxinfo").html(
          a7.txt.latestMixInfo
            .replace("%{mix_total}", h9(uN.totalNbMix))
            .replace("%{version_name}", px.name),
        )
      : $("#mixlist #latestbox .boxinfo").html(
          a7.txt.latestMixInfo.split("<br>")[0],
        );
    $("#mixlist #list-day .boxinfo").html(a7.txt.top50Info);
    $("#mixlist #list-week .boxinfo").html(a7.txt.top50Info);
    $("#mixlist #list-month .boxinfo").html(a7.txt.top50Info);
    $("#mixlist #list-year .boxinfo").html(a7.txt.top50Info);
    $("#mixlist .box-info .offline .txt").html(a7.txt.offline);
    $("#watch-info #bt-save .txt").html(a7.bt.save);
    $("#watch-info .offline .txt").html(a7.txt.offline);
    if (pB && pB.getMixlist) {
      var a9 =
        0 == pB.getMixlist().length
          ? lN("txt.mixlistEmpty")
          : lN("txt.mixlistInfo");
      $("#mixlist #list-mymix .boxinfo").html(a9);
    }
    $("#watch-info .date, .box-info .date").each(function () {
      var F5 = F4;
      if ($(this).attr("data-date")) {
        var ab = $(this).attr("data-date");
        $(this).html(t2(ab));
      }
    });
    $("#pop-switch .title").html(a7.txt.enjoyVersion);
  } else {
    $(a6.zLYNb).html(lN("txt.baseline"));
    $("#page-splash #sp-experience").html(lN("txt.sp-experience"));
    $("#page-splash #sp-choose").html(lN("txt.selectVersion"));
  }
  hz(oY) && oY.isOpen() && oY.refresh();
}
function lK(a6) {
  var F6 = yB,
    a7 = {
      XdHxw: function (ah) {
        return ah();
      },
      gFnnW: function (ah, aj) {
        return ah + aj;
      },
    },
    a8 = a6 && a6.lang ? a6.lang : null,
    a9 =
      hz(a8) && hz(lF[a8])
        ? a8
        : hz(iT.lang) && "" != iT.lang
          ? iT.lang
          : "" != iS.language
            ? iS.language
            : l1;
  iD && (a9 = gP("lang") ? gP("lang") : iS.language);
  window.electron &&
    hy(a8) &&
    "" == iT.lang &&
    hz(electron.vars.lang) &&
    (a9 = lH(electron.vars.lang));
  a9 = lH(a9);
  hy(lF[a9]) && (a9 = l1);
  $("#pop-language .box-lang .bt-soft#bt-lang-" + a9).addClass("active");
  hz(l0) && $("body").removeClass("lang-" + l2);
  var ab = new XMLHttpRequest();
  ab.addEventListener(
    "load",
    function () {
      var F7 = F6;
      if (200 != this.status) return (ag(), false);
      l0 = gZ(this.responseText);
      k5({
        lang: (l2 = a9),
      });
      $("body").addClass("lang-" + l2);
      a6 && a6.cbck && a6.cbck();
      yb("language", "load_success", l2);
    },
    false,
  );
  ab.addEventListener("error", ag, false);
  function ag() {
    var F8 = F6;
    return (a6 && a6.fail ? a6.fail() : lL(), false);
  }
  ab.open("GET", a7.gFnnW("./lang/" + a9, ".json"));
  ab.send();
}
function lL() {
  var F9 = yB;
  k5({
    lang: l1,
  });
  oW.open(
    "Impossible to load language settings. Please reload or force to quit the app then retry.",
    "ERROR",
    ["Reload"],
    [gH],
    true,
  );
}
function lM(a6) {
  var Fb = yB,
    a7 = $(a6.currentTarget),
    a8 = a7.attr("id").replace("bt-lang-", "");
  if (!a7.hasClass("active")) {
    {
      $("#pop-language .box-lang .bt").removeClass("active");
      a7.addClass("active");
      lK({
        cbck: lJ,
        lang: a8,
      });
    }
  }
}
function lN(a6) {
  var Fg = yB,
    a7 = {
      RMIxI: function (aj, ak) {
        return aj < ak;
      },
    };
  for (
    var a8 = a6.split("."), a9 = l0.trad, ab = 0, ag = a8.length;
    a7.RMIxI(ab, ag);
    ab++
  ) {
    var ah = a8[ab];
    if (!(ah in a9)) return;
    a9 = a9[ah];
  }
  return a9;
}
var lO,
  lP,
  lQ,
  lR,
  lS,
  lT,
  lU,
  lV,
  lW,
  lX,
  lY,
  lZ,
  m0,
  m1 = {};
function m2() {
  var Fh = yB,
    a6 = {
      BeLYy: "gameFrontBot",
      phECT: function (aq, av) {
        return aq < av;
      },
      WgQrH: "sound",
      PEDSx: "sndB",
      nUbpt: function (aq, av) {
        return aq < av;
      },
      xxvTw: "bonus",
    };
  s9 = px.totalframe;
  sb = s9 / 2;
  lO = {};
  lP = [];
  lQ = (lQ = px.animearray.length) > 20 ? 20 : lQ;
  lR = px.bonusarray.length;
  lW = 0;
  lX =
    (lS = 2 * lQ + (lR = lR > 3 ? 3 : lR) + 1) +
    (lT = lR) +
    (lU = lQ) +
    (lV = lQ) +
    2;
  lY = [];
  lZ = 0;
  m0 = "./";
  var a7 = 0,
    a8 = "";
  lO.sound = [];
  for (a7 = 0; a7 < lQ; a7++) {
    lO.sound.push({
      sndA: 0,
      sndB: 0,
    });
    lP.push({
      imgSprite: null,
      ratio: null,
      width: null,
      height: null,
      headWidth: null,
      headHeight: null,
      totalFrames: null,
      imgData: null,
      color: px.animearray[a7].color,
    });
  }
  lO.bonus = [];
  for (a7 = 0; a7 < lR; a7++)
    lO.bonus.push({
      snd: 0,
      predrop: 0,
    });
  lO.metro = [
    {
      snd: 0,
    },
  ];
  var a9 = gF(
      iR ? "0_polo.png" : j1 ? "polo-sprite-tshirt.png" : "polo-sprite.png",
    ),
    ab = iR ? vP["anime/" + a9].dataURL : "./img/" + a9,
    ag = iR
      ? vP["image/game-bck.gif"]?.["dataURL"] ||
        vP["image/game-bck.jpg"]?.["dataURL"]
      : "" + m0 + px.folder + "image/game-bck.jpg",
    ah = iR ? vP["image/game-front-top.png"]?.["dataURL"] : null,
    aj = iR ? vP["image/game-front-bot.png"]?.["dataURL"] : null,
    ak = iR
      ? vP["image/game-picto.png"].dataURL
      : "" + m0 + px.folder + "image/game-picto.png";
  (lY = []).push({
    func: m9,
    params: {
      keyname: "spritePolo",
      path: ab,
    },
  });
  lY.push({
    func: m9,
    params: {
      keyname: "gameBck",
      path: ag,
    },
  });
  lY.push({
    func: m9,
    params: {
      keyname: "gamePicto",
      path: ak,
    },
  });
  ah &&
    lY.push({
      func: m9,
      params: {
        keyname: "gameFrontTop",
        path: ah,
      },
    });
  aj &&
    lY.push({
      func: m9,
      params: {
        keyname: a6.BeLYy,
        path: aj,
      },
    });
  pD && 9 != pF && lY.pop();
  for (a7 = 0; a6.phECT(a7, lQ); a7++)
    px.animearray[a7].uniqsnd
      ? (lY.push({
          func: m8,
          params: ["sound", px.animearray[a7].soundA, a7, "sndA", true],
        }),
        lX--)
      : (lY.push({
          func: m8,
          params: [a6.WgQrH, px.animearray[a7].soundA, a7, "sndA"],
        }),
        lY.push({
          func: m8,
          params: ["sound", px.animearray[a7].soundB, a7, a6.PEDSx],
        }));
  for (a7 = 0; a6.nUbpt(a7, lR); a7++) {
    lY.push({
      func: m8,
      params: ["bonus", px.bonusarray[a7].sound, a7, "snd"],
    });
    px.bonusarray[a7].predrop &&
      lY.push({
        func: m8,
        params: [a6.xxvTw, px.bonusarray[a7].predrop, a7, "predrop"],
      });
    a8 = gF(px.bonusarray[a7].name);
    lY.push({
      func: mh,
      params: [a8, a7],
    });
  }
  for (a7 = 0; a7 < lU; a7++) {
    a8 = px.animearray[a7].animeData;
    lY.push({
      func: mb,
      params: [a8, a7],
    });
    a8 = gF(px.animearray[a7].anime);
    lY.push({
      func: mg,
      params: [a8, a7],
    });
  }
  m3();
}
function m3() {
  var Fj = yB;
  m4();
  lZ < lY.length && (lY[lZ].func(lY[lZ].params), lZ++);
}
function m4() {
  var Fk = yB;
  lW++;
  var a8 = Math.round((lW / lX) * 100);
  a8 = (a8 = a8 < 5 ? 5 : a8) > 100 ? 100 : a8;
  og.css({
    width: String(a8) + "%",
  });
  lW == lX && (qE(), pY(), j7 && gx("appLoadingComplete"));
}
var m5 = false,
  m6 = [];
function m7(a6) {
  var Fq = yB,
    a7 = {
      CzSKI: function (ab, ag) {
        return ab(ag);
      },
    };
  if (!m5 && "mp3" == iV && px.format.includes("ogg")) {
    iV = "ogg";
    m8(a6);
  } else {
    var a8 = [
        {
          txt: "Reload",
          func: () => {
            gJ(true);
          },
        },
      ],
      a9 = m6.map((ab) => ab + "[%]").join("");
    iR &&
      !iQ &&
      a8.unshift({
        txt: "Report bug",
        func: () => {
          lE(null, a9);
        },
      });
    kB({
      error: a9,
      buttons: a8,
    });
    m6 = [];
  }
}
function m8(a6) {
  var Fv = yB,
    a7 = a6[0],
    a8 = a6[1],
    a9 = a6[2],
    ab = a6[3],
    ag = !hy(a6[4]) && a6[4],
    ah = "" + m0 + px.folder + "sound/" + iV + "/" + a8 + "." + iV;
  ah = iR ? vP["sound/" + iV + "/" + a8 + "." + iV].dataURL : ah;
  var aj = new XMLHttpRequest();
  aj.open("GET", ah, true);
  aj.responseType = "arraybuffer";
  aj.onload = function () {
    sQ.decodeAudioData(
      aj.response,
      function (ak) {
        var Fw = a5;
        lO[a7][a9][ab] = ak;
        ag && (lO[a7][a9].sndB = ak);
        m5 || (m5 = true);
        m3();
      },
      function (ak) {
        m6.push("decoding " + iV + "/" + a8 + "." + iV);
        m7(a6);
      },
    );
  };
  aj.onerror = function (ak) {
    var Fx = Fv;
    m6.push("XHR " + iV + "/" + a8 + "." + iV);
    m7(a6);
  };
  aj.send();
}
function m9(a6) {
  var Fy = yB,
    a7 = new Image();
  a7.onload = function () {
    var Fz = Fy;
    m1[a6.keyname] = this;
    m3();
  };
  a7.onerror = function () {
    var FA = Fy;
    kB({
      error: "load image " + a6.path.replace(m0, ""),
      action: "reload",
    });
  };
  a7.src = a6.path;
}
function mb(a6) {
  var FB = yB,
    a7 = {
      nFjtd: function (ah, aj) {
        return ah(aj);
      },
      lCxVt: "XHR ",
    },
    a8 = a6[0],
    a9 = a6[1],
    ab = iR ? vP["anime/" + a8].dataURL : "" + m0 + px.folder + "anime/" + a8,
    ag = new XMLHttpRequest();
  ag.open("GET", ab, true);
  ag.responseType = "json";
  ag.onload = function () {
    var FC = FB;
    for (
      var ah = ag.response, aj = ah.arrayFrame, ak = aj.length, aq = [], av = 0;
      av < ak;
      av++
    ) {
      var aw = aj[av].prop.split(",");
      aq.push([
        parseInt(aw[0]),
        parseInt(aw[1]),
        parseInt(aw[2]),
        parseInt(aw[3]),
      ]);
    }
    lP[a9].imgData = aq;
    lP[a9].width = Number(ah.width);
    lP[a9].height = Number(ah.height);
    lP[a9].headHeight = Number(ah.headHeight);
    lP[a9].version = ah?.["version"] ? Number(ah.version) : 0;
    lP[a9].bat = "true" === ah?.["bat"] || "1" === ah?.["bat"];
    lP[a9].gap = ah?.["gap"] ? Number(ah.gap) : 0;
    m3();
  };
  ag.onerror = function () {
    var FD = FB;
    kB({
      error: a7.lCxVt + ab.replace(m0, ""),
      action: "reload",
    });
  };
  ag.send();
}
function mg(a6) {
  var FE = yB;
  var a9 = a6[0],
    ab = a6[1],
    ag = iR ? vP["anime/" + a9].dataURL : "" + m0 + px.folder + "anime/" + a9,
    ah = new Image();
  ah.crossOrigin = "anonymous";
  ah.onload = function () {
    var FF = FE;
    lP[ab].imgSprite = ah;
    m3();
  };
  ah.onerror = function () {
    var FG = FE;
    kB({
      error: "load " + ag.replace(m0, ""),
      action: "reload",
    });
  };
  ah.src = ag;
}
function mh(a6) {
  var FH = yB,
    a7 = {
      hNRcS: function (aj, ak) {
        return aj + ak;
      },
      hWTAQ: "video/",
      JXJiC: "GET",
    },
    a8 = a6[0],
    a9 = "bonus/" + a8 + "." + iW,
    ab = iR ? vP[a9]?.["dataURL"] : "" + m0 + px.folder + a9,
    ag = a6[1] + 1;
  if (j9 && !jb && iH >= 174) mj(a8, ag, ab, a6);
  else {
    var ah = new XMLHttpRequest();
    ah.onload = function () {
      var FI = FH;
      const aj = this.response,
        ak = new Blob([aj], {
          type: a7.hNRcS(a7.hWTAQ, iW),
        }),
        aq = URL.createObjectURL(ak);
      mj(a8, ag, aq, a6);
    };
    ah.onerror = function () {
      var FJ = FH;
      mq.push("XHR " + a9);
      mv(a6);
    };
    ah.open(a7.JXJiC, ab);
    ah.responseType = "blob";
    ah.send();
  }
}
function mj(a6, a7, a8, a9) {
  var FK = yB,
    ab = {
      eJFgh: "webkit-playsinline",
    },
    ag = document.createElement("video");
  ag.src = a8;
  ag.type = "video/" + iW;
  ag.muted = true;
  ag.setAttribute("playsinline", "playsinline");
  ag.setAttribute(ab.eJFgh, "webkit-playsinline");
  ag.setAttribute("muted", "");
  ag.onerror = function (ah) {
    var FL = FK;
    mq.push("onerror " + a6 + "." + iW + " " + (2 == jy ? "HD" : "LD"));
    mv(a9);
  };
  ag.oncanplaythrough = async function (ah) {
    var FM = FK;
    "NDetH" === "GzrjF"
      ? a9(() => {
          ah(aj);
        })
      : ((mk = true),
        (ag.oncanplaythrough = null),
        oC.prepend("<div class='video' id='video" + a7 + "'></div>"),
        oC.find(".video#video" + a7).append(ag),
        m3());
  };
  ag.load();
}
var mk = false,
  mq = [];
function mv(a6) {
  var FN = yB,
    a7 = {
      eaRTg: "mp4",
      UqYqH: "Report bug",
    };
  if (!mk && a7.eaRTg == iW && px.format.includes("webm")) {
    iW = "webm";
    mh(a6);
  } else {
    var a8 = [
        {
          txt: "Reload",
          func: () => {
            gJ(true);
          },
        },
      ],
      a9 = mq.map((ab) => ab + "[%]").join("");
    iR &&
      !iQ &&
      a8.unshift({
        txt: a7.UqYqH,
        func: () => {
          lE(null, a9);
        },
      });
    kB({
      error: a9,
      buttons: a8,
    });
    mq = [];
  }
}
async function mw(a6) {
  var FO = yB,
    a7 = {
      BbqHx: "app.json",
      zuvxt: function (ab, ag) {
        return ab(ag);
      },
    };
  const a8 = document.getElementById("fade-all");
  a8.innerHTML =
    '<div class="preload-mod"><svg class="svg-box kf-breathe"><path d="M46.1797,18.3269c-0.0698-0.0468-0.1465-0.0776-0.2218-0.1116c-0.0135-0.008-15.3828-6.3786-15.3828-6.3786c-0.3671-0.1523-0.7803-0.1523-1.1474,0c0,0-15.3673,6.3694-15.38,6.377c-0.0762,0.0342-0.1541,0.0657-0.2251,0.1133c-0.4164,0.2784-0.6665,0.7462-0.6665,1.2472l-0.0024,20.852c0,0.607,0.3657,1.1537,0.9263,1.3857l15.3453,6.3516c0.1836,0.0762,0.3789,0.1142,0.5736,0.1142c0.1949,0,0.3902-0.038,0.5738-0.1142l15.3453-6.3516c0.5604-0.2319,0.9263-0.7787,0.9263-1.3857l0.0019-20.852C46.8463,19.073,46.5962,18.6053,46.1797,18.3269z M30.0013,24.3021l-11.4233-4.728l11.4235-4.7281l11.423,4.7281L30.0013,24.3021z"/><path id="cog" d="M33.4068,41.4008c1.1468-0.6622,2.5255-0.5503,3.5392,0.1689c0.7825-0.8945,1.3934-1.9393,1.7857-3.0882c-1.1309-0.5178-1.9181-1.6565-1.9181-2.9816s0.7871-2.4638,1.9181-2.9816c-0.3923-1.1489-1.0033-2.1937-1.7857-3.0882c-1.0136,0.7192-2.3923,0.8311-3.5392,0.1689c-1.1489-0.6634-1.7417-1.9167-1.6228-3.1564c-0.5775-0.1131-1.1733-0.176-1.784-0.176s-1.2065,0.0628-1.784,0.176c0.1189,1.2397-0.4739,2.493-1.6228,3.1564c-1.1468,0.6622-2.5255,0.5503-3.5392-0.1689c-0.7825,0.8945-1.3934,1.9393-1.7857,3.0882c1.1309,0.5178,1.9181,1.6565,1.9181,2.9816s-0.7871,2.4638-1.9181,2.9816c0.3923,1.1489,1.0033,2.1937,1.7857,3.0882c1.0136-0.7192,2.3923-0.8311,3.5392-0.1689c1.1489,0.6634,1.7417,1.9167,1.6228,3.1564c0.5775,0.1131,1.1733,0.176,1.784,0.176s1.2065-0.0628,1.784-0.176C31.6651,43.3175,32.2579,42.0642,33.4068,41.4008z M26.7194,35.5c0-1.8118,1.4688-3.2806,3.2806-3.2806s3.2806,1.4688,3.2806,3.2806S31.8118,38.7806,30,38.7806S26.7194,37.3118,26.7194,35.5z"/></svg></div>';
  const a9 = a8.querySelector(".preload-mod");
  a9.classList.add("fadeIn");
  a9.addEventListener(
    iF,
    async function () {
      var FP = FO,
        ab = {
          pyDDL: function (ah, aj) {
            return ah(aj);
          },
        };
      const ag = gP("v");
      await tv({
        path: "incredimods",
        file: ag + ".json",
      })
        .then((ah) => {
          var FQ = FP;
          if (!ah.hasOwnProperty("data")) throw new Error();
          if (!(
            (vP = ah.data)["app.json"] &&
            vP[a7.BbqHx].dataURL &&
            vP["app.json"].dataURL.split(",").length > 1
          ))
            throw new Error();
          {
            const aj = h5(vP["app.json"].dataURL.split(",")[1]);
            let ak = JSON.parse(aj);
            delete ak.folder;
            delete ak.version;
            ak.version = pF;
            gb["v" + ak.version] = ak;
            document
              .querySelector("#fade-all .preload-mod")
              ?.["classList"]["add"]("svgChangeFill");
            a6 && a6();
          }
        })
        .catch((ah) => {
          var FR = FP;
          kB({
            error: "load " + ag + ".json",
          });
        });
    },
    {
      once: true,
    },
  );
}
var mx = function () {
    var FS = yB;
    return (
      (this.sync = function (a6) {
        hz(a6);
      }),
      (this.save = gh),
      (this.remove = gh),
      this
    );
  },
  my = function () {
    var FT = yB,
      a6 = {
        cvjFY: " KB\n",
      },
      a7 = this;
    return (
      (this.setItem = function (a8, a9, ab) {
        var FU = FT;
        window.localStorage.setItem(a8, a9);
        ab && nR.save(a8, a9);
      }),
      (this.getItem = function (a8) {
        var FV = FT;
        return window.localStorage.getItem(a8);
      }),
      (this.getAllItem = function () {
        var FW = FT;
        return window.localStorage;
      }),
      (this.removeItem = function (a8, a9) {
        var FX = FT;
        window.localStorage.removeItem(a8);
        a9 && nR.remove(a8);
      }),
      (this.clear = function () {
        var FY = FT;
        window.localStorage.clear();
      }),
      (this.weight = function () {
        var FZ = FT,
          a8,
          a9,
          ab = window.localStorage,
          ag = 0,
          ah = "LS | --------------------------\n";
        for (a9 in ab) {
          ag += a8 = 2 * (ab[a9].length + a9.length);
          ah +=
            "LS | " +
            a9.substr(0, 50) +
            " = " +
            (a8 / 1024).toFixed(2) +
            " KB\n";
        }
        return (
          (ah += "LS | Total = " + (ag / 1024).toFixed(2) + a6.cvjFY),
          (ah += "LS | --------------------------")
        );
      }),
      (this.restoreMixFromDB = function (a8) {
        var G0 = FT,
          a9 = {
            HrTPy: "mix-",
            aEGrF: function (ah, aj) {
              return ah != aj;
            },
            ZHtmh: function (ah, aj) {
              return ah + aj;
            },
          },
          ab = a8 || gh,
          ag = k7();
        ag.uuids = jF();
        iU &&
          (ag.uuids.length || ag.guid) &&
          $.ajax({
            type: "GET",
            url: iM + "ph4/api.php?q=mix-restore",
            data: ag,
            dataType: "json",
            crossdomain: true,
            success: function (ah) {
              var G1 = G0;
              kg(ah);
              if ("success" == ah.state) {
                a7.setTimerCall("restore");
                ah.mixlist.forEach(function (av) {
                  var G4 = G1;
                  av.synced = true;
                  av.online = true;
                  av.mymix = true;
                  pB.deleteMix(a9.HrTPy + av.link);
                  pB.deleteMix("mix-" + av.id);
                  var aw = pB.deleteMix("fav-" + av.link);
                  aw = !!pB.deleteMix("fav-" + av.id) || aw;
                  pB.saveMix(av);
                  aw && pB.saveMix(av, true);
                });
                pB.getAllMix().forEach(function (av) {
                  var G2 = G1;
                  av.mymix &&
                    av.online &&
                    !av.synced &&
                    (a7.removeItem("mix-" + av.link),
                    a7.removeItem("fav-" + av.link),
                    a7.removeItem("mix-" + av.id),
                    a7.removeItem("fav-" + av.id),
                    0);
                });
                var aq = jF();
                aq.forEach(function (av) {
                  var G5 = G1;
                  a9.aEGrF(av.toUpperCase(), iS.uuid.toUpperCase()) &&
                    !gB(ah.uuidlist, av, false) &&
                    (a7.removeItem("uuid-" + av, true), 0);
                });
                ah.uuidlist.forEach(function (av) {
                  var G3 = G1;
                  a7.setItem(a9.ZHtmh("uuid-", av.toUpperCase()), "", true);
                  0;
                });
                ab({
                  msg: "ok",
                  nb: ah.mixlist.length,
                });
              } else
                ab({
                  msg: "bug",
                });
            },
            error: function (ah) {
              var G6 = G0;
              ab({
                msg: "error",
              });
            },
          });
      }),
      (this.setTimerCall = function (a8) {
        var G7 = FT;
        a7.setItem("timer-" + a8, new Date());
      }),
      (this.getTimerCall = function (a8) {
        var G8 = FT;
        return a7.getItem("timer-" + a8);
      }),
      (this.deleteTimerCall = function (a8) {
        var G9 = FT;
        a7.removeItem("timer-" + a8);
      }),
      (this.isTimerExpired = function (a8, a9) {
        var Gb = FT;
        let ab = a7.getItem("timer-" + a8);
        return !ab || new Date() - new Date(ab) >= 60 * a9 * 1000;
      }),
      this
    );
  },
  mz = function () {
    var Gg = yB,
      a6 = {
        TZVOc: function (a8, a9) {
          return a8(a9);
        },
        PBejW: "restore",
      },
      a7 = this;
    this.saveMix = function (a8, a9) {
      var Gh = Gg,
        ab = !!hz(a9) && a9;
      if (hz(a8) && a8.id) {
        var ag = (ab ? "fav-" : "mix-") + a8.id,
          ah = h0(a8);
        return (nQ.setItem(ag, ah), true);
      }
      return false;
    };
    this.deleteMix = function (a8) {
      var Gj = Gg;
      if (hz(nQ.getItem(a8))) return (nQ.removeItem(a8, true), true);
      return false;
    };
    this.deleteMixById = function (a8) {
      var Gk = Gg,
        a9,
        ab = a7.getAllMix(true),
        ag = a7.getAllMix(true, true);
      for (a9 in ab)
        ab[a9].id == a8 &&
          (a7.deleteMix("mix-" + ab[a9].id), a7.deleteMix("fav-" + ab[a9].id));
      for (a9 in ag)
        ag[a9].id == a8 &&
          (a7.deleteMix("fav-" + ag[a9].id), a7.deleteMix("mix-" + ag[a9].id));
    };
    this.getMix = function (a8) {
      var Gm = Gg;
      return !!hz(nQ.getItem(a8)) && gZ(nQ.getItem(a8));
    };
    this.getAllMix = function (a8, a9) {
      var Gq = Gg,
        ab = !!hz(a8) && a8,
        ag = !!hz(a9) && a9,
        ah = [],
        aj = nQ.getAllItem(),
        ak = ag ? "fav-" : "mix-";
      for (var aq in aj)
        if (-1 != aq.indexOf(ak)) {
          var av = gZ(aj[aq]);
          hy(av.datedb) && (av.datedb = hz(av.date) ? av.date : gV());
          ab ? pF && av.version == pF && ah.push(av) : ah.push(av);
        }
      return ah;
    };
    this.getMixlist = function () {
      var Gv = Gg,
        a8 = a7.getAllMix(true, false);
      return a7.sortArrayMix(a8);
    };
    this.getFavlist = function (a8) {
      var Gw = Gg,
        a9 = !!hz(a8) && a8,
        ab = a7.getAllMix(a9, true);
      return a7.sortArrayMix(ab);
    };
    this.sortArrayMix = function (a8, a9) {
      var Gx = Gg;
      return (
        a8.sort(function (ab, ag) {
          var Gy = Gx;
          return ag.datedb > ab.datedb ? 1 : ag.datedb < ab.datedb ? -1 : 0;
        }),
        true === a9 && (a8 = a8.reverse()),
        a8
      );
    };
    this.getLastMix = function () {
      var Gz = Gg,
        a8 = a7.getAllMix(false),
        a9 = a8.length;
      return a9 > 0 ? a8[a9 - 1] : null;
    };
    this.getLastDjName = function () {
      var GA = Gg,
        a8 = a7.getLastMix();
      return hz(a8) ? a8.name : "";
    };
    this.deleteAllMix = function () {
      var GB = Gg,
        a8 = nQ.getAllItem();
      for (var a9 in a8)
        (-1 == a9.indexOf("mix-") && -1 == a9.indexOf("fav-")) ||
          nQ.removeItem(a9);
    };
    this.getOnlineMixIds = function () {
      var GC = Gg,
        a8 = a7.getAllMix(false),
        a9 = [];
      for (var ab in a8) {
        var ag = a8[ab];
        /^[0-9]+$/.test(ag.id) && /^[0-9]+$/.test(ag.link) && a9.push(ag.id);
      }
      return a9;
    };
    this.getStatMixOnline = function (a8) {
      var GD = Gg,
        a9 = {
          UaeSV: function (ah, aj) {
            return ah < aj;
          },
        },
        ab = a7.getOnlineMixIds(),
        ag = k7();
      ag.mixids = ab;
      ab.length
        ? $.ajax({
            type: "GET",
            url: iM + "ph4/api.php?q=mix-stat",
            data: ag,
            dataType: "json",
            crossdomain: true,
            success: function (ah) {
              var GE = GD;
              kg(ah);
              if ("success" == ah.state) {
                ug.mymix = new Date();
                var aw = ah.list,
                  ax = [];
                aw.forEach(function (ay) {
                  var GF = GE;
                  ax.push(parseInt(ay.id));
                  var az = a7.getMix("mix-" + ay.link);
                  az.id = ay.id;
                  az.newnbview = ay.nbview;
                  az.newnblike = ay.nblike;
                  a7.saveMix(az);
                });
                if (a9.UaeSV(ax.length, ab.length)) {
                  var aq = gA(ax, ab);
                  for (var av of aq) a7.deleteMixById(av);
                }
                undefined !== a8 && a8();
              }
            },
            error: function (ah) {},
          })
        : undefined !== a8 && a8();
    };
    this.getStatFavOnline = function (a8) {
      var GG = Gg,
        a9 = {
          AZFAH: function (aj, ak) {
            return aj < ak;
          },
        },
        ab = a7.getFavlist(true),
        ag = [];
      ab.forEach(function (aj) {
        var GH = GG;
        (aj.mymix && !aj.online) || !hz(aj.id) || ag.push(parseInt(aj.id));
      });
      var ah = k7();
      ah.mixids = ag;
      ag.length
        ? $.ajax({
            type: "GET",
            url: iM + "ph4/api.php?q=mix-stat",
            data: ah,
            dataType: "json",
            crossdomain: true,
            success: function (aj) {
              var GI = GG;
              kg(aj);
              if ("success" == aj.state) {
                ug.myfav = new Date();
                var ak = aj.list,
                  aq = [];
                ak.forEach(function (ax) {
                  var GJ = GI;
                  aq.push(ax.id);
                  var aA = a7.getMix("fav-" + ax.id);
                  aA.id = ax.id;
                  aA.nbview = ax.nbview;
                  aA.nblike = ax.nblike;
                  a7.saveMix(aA, true);
                });
                if (a9.AZFAH(aq.length, ag.length)) {
                  var av = gA(aq, ag);
                  for (var aw of av) a7.deleteMixById(aw);
                }
                undefined !== a8 && a8();
              }
            },
            error: function (aj) {},
          })
        : undefined !== a8 && a8();
    };
    this.tryConnectDB = function () {
      var GK = Gg;
      iU &&
        nQ.isTimerExpired(a6.PBejW, 30) &&
        nQ.restoreMixFromDB(function () {
          var GL = GK;
          a7.saveMixesOffline();
        });
    };
    this.deleteOldLocalMixes = function () {
      var GM = Gg,
        a8,
        a9 = a7.getFavlist();
      for (a8 in a9) {
        var ab = a9[a8];
        ab.link &&
          /[0-9]/.test(ab.link) &&
          /[a-zA-Z]/.test(ab.link) &&
          a7.deleteMix("fav-" + ab.link);
      }
      var ag = a7.getAllMix();
      for (a8 in ag) {
        {
          var ah = ag[a8];
          ah.link &&
            /[0-9]/.test(ah.link) &&
            /[a-zA-Z]/.test(ah.link) &&
            a7.deleteMix("mix-" + ah.link);
        }
      }
    };
    this.saveMixesOffline = function () {
      var GN = Gg,
        a8 = a7.getAllMix();
      if (a8.length)
        for (var a9 in a8) {
          {
            var ab = a8[a9];
            /^[a-z]+$/.test(ab.id) && lx(ab);
          }
        }
    };
    this.deleteOldLocalMixes();
  },
  mA = function (a6, a7, a8) {
    var GO = yB,
      a9 = {
        HrJYX: function (aO, aP) {
          return aO < aP;
        },
        YIoOt: ".svg",
        xqmps: "unlock",
        ieQNL: function (aO, aP) {
          return aO !== aP;
        },
        ReKHQ: function (aO) {
          return aO();
        },
        JwzmX: "inprogress",
        IUXFZ: function (aO, aP) {
          return aO(aP);
        },
        FJyub: "showCircle",
        QrNAD: function (aO, aP) {
          return aO && aP;
        },
        wQkJw: function (aO, aP) {
          return aO - aP;
        },
        LDgZj: "bonus",
        NSeBv: "canvas-bt-bonus-",
      },
      ab,
      ag = this,
      ah = a7,
      aj = a6 + 1,
      ak = $("#bt-bonus-" + aj),
      aq = ak.find(".quarter"),
      av = $(".circle", ak),
      aw = $("#box-video .video#video" + aj),
      ax = $("#box-video .video#video" + aj + " video")[0],
      ay = false,
      az = false,
      aA = new tT(a9.LDgZj + aj),
      aB = new tT("predrop" + aj),
      aC = a8.snd,
      aD = a8.predrop,
      aE = gE(ah.code),
      aF = aE.length,
      aG = [],
      aH = 0,
      aI = 0;
    this.$div = aw;
    this.tabSVG = aG;
    this.video = ax;
    this.found = false;
    this.unlock = false;
    ag.cntCode = 0;
    ag.nbLoop = ah.loop;
    ag.sound = aA;
    this.init = function () {
      var GP = GO,
        aO = px.version,
        aP = nQ.getItem("v" + aO + "-bonus-complete") || 0;
      0 == ag.getId() || ag.getId() <= aP ? ag.unlockme() : ag.lockme();
      for (var aQ = 0; a9.HrJYX(aQ, aF); aQ++) {
        var aR = {
          obj: $(".svg.q" + (aQ + 1), aq),
          col: $(".svg.q" + (aQ + 1) + " svg", aq).css("fill"),
        };
        aG.push(aR);
      }
      ag.modeTouch();
    };
    this.reinit = function () {
      var GQ = GO;
      ag.hideLoader();
      ak.removeClass("inprogress found bounce");
      aq.find(a9.YIoOt).removeClass("directshow show hide");
      ag.found = false;
      ag.inprogress = false;
      ag.cntCode = 0;
      ag.modeTouch();
    };
    this.modeTouch = function () {
      var GR = GO,
        aO = {
          hBCdb: function (aP, aQ) {
            return aP(aQ);
          },
        };
      ak.off().on(j8.down, ag.touchStart);
    };
    this.modeClick = function () {
      var GS = GO;
      ak.off().on(j8.down, ag.launchVideo);
    };
    this.unlockme = function () {
      var GT = GO;
      ak.addClass("unlock");
      this.unlock = true;
    };
    this.lockme = function () {
      ak.removeClass(a9.xqmps);
      this.unlock = false;
    };
    this.getId = function () {
      return aj - 1;
    };
    this.getCode = function () {
      return aE;
    };
    var aJ = ak.find(".box-loader .zone"),
      aK = aJ.find(".loader"),
      aL = aJ.find(".bar"),
      aM = false;
    this.showLoader = function () {
      var GU = GO;
      aM = true;
      aK.addClass("show");
      aL.css({
        "animation-duration": h8(t6() / 1000, 2) + "s",
      });
      aL.addClass("progress");
    };
    this.hideLoader = function () {
      var GV = GO;
      aM && ((aM = false), aK.removeClass("show"), aL.removeClass("progress"));
    };
    var aN = new mB(a9.NSeBv + aj);
    aN.init(43, 43, 1, 35, 16);
    this.playPredrop = function (aO) {
      var GW = GO;
      aO = hz(aO) ? aO : 0;
      aB.prepare(aD, 0);
      aB.play(aO, true);
      az = true;
    };
    this.stopPredrop = function () {
      var GX = GO;
      if (a9.ieQNL("LYsVU", "LYsVU")) return a7.hasClass("show");
      else
        az &&
          ("IvkXh" === "IvkXh"
            ? (aB.stop(true), (az = false))
            : (a8.$icon.off(), a9.$popup.find("#bt-more-info").off()));
    };
    this.hasCode = function (aO) {
      var GY = GO;
      return -1 != aE.indexOf(aO);
    };
    this.checkCode = function (aO, aP) {
      var GZ = GO,
        aQ = aE.indexOf(aO);
      aQ > -1 && (aP ? ag.showQuarter(aQ) : ag.hideQuarter(aQ));
    };
    this.showQuarter = function (aO) {
      var H0 = GO;
      var aT = {
        wiTvx: "show",
      };
      ag.cntCode++;
      var aR = aG[aO].obj,
        aS = aG[aO].col;
      ag.cntCode == aF && ag.unlock && ag.hasBeenFound();
      1 == ag.cntCode && ((ag.inprogress = true), ak.addClass("inprogress"));
      av.addClass("show").one(iF, function (aU) {
        $(aU.target).removeClass(aT.wiTvx);
      });
      av.css({
        "border-color": aS,
      });
      aR.removeClass("hide").addClass("directshow show");
    };
    this.hideQuarter = function (aO) {
      var H1 = GO,
        aP = aG[aO].obj;
      ag.unlock
        ? aP.addClass("hide").one(iF, function (aQ) {
            var H2 = H1;
            $(aQ.target).removeClass("directshow show hide");
          })
        : aP.removeClass("directshow show hide");
      ag.cntCode == aF && (rG(), this.notFoundAnymore());
      ag.cntCode--;
      ag.cntCode < 0 && (ag.cntCode = 0);
      0 == ag.cntCode && ((ag.inprogress = false), ak.removeClass(a9.JwzmX));
    };
    this.hideClock = function () {
      var H3 = GO;
      aN.stop(true);
    };
    this.render = function () {
      var H4 = GO;
      aN.render();
    };
    this.hasBeenFound = function () {
      var H5 = GO;
      "gppSN" !== "tsqij"
        ? (!qA && (ak.addClass("found bounce"), kN()),
          ag.modeClick(),
          (ag.found = true))
        : a8(a9);
    };
    this.notFoundAnymore = function () {
      var H6 = GO;
      qA || ak.removeClass("found bounce");
      ag.found = false;
      ag.hideClock();
      ag.hideLoader();
      ag.modeTouch();
    };
    this.touchStart = function (aO) {
      var H7 = GO;
      aO.preventDefault();
      if (ag.unlock)
        !rX &&
          ("Lvagc" !== "gwVKH"
            ? ((ab = ~aO.type.indexOf("touch") ? ak : nS).on(
                j8.up,
                ag.touchEnd,
              ),
              (aH = gR()),
              sW(aj))
            : ((ab = false),
              ag.isOpen() &&
                ah({
                  error: "load modio " + aj,
                })));
      else kM();
    };
    this.touchEnd = function (aO) {
      var H8 = GO;
      aO.preventDefault();
      ab.off(j8.up, ag.touchEnd);
      sY(aH);
    };
    this.launchVideo = function () {
      var H9 = GO;
      if (a9.QrNAD(!rY, !rX)) {
        var aO = !px.bonusloopA || s2;
        if (!pI && t5() < 500 && aO);
        else {
          0;
          ag.modeTouch();
          ag.showLoader();
          qh.xmlAction("bonus", ag);
          rF(aj);
          ak.removeClass("bounce");
          av.addClass("showCircle").one(iF, function (aP) {
            var Hb = H9;
            $(aP.target).removeClass(a9.FJyub);
          });
          ag.prepareVideo(1);
        }
      }
    };
    this.prepareVideo = function (aO) {
      var Hg = GO;
      ax.error && ax.load();
      aI = (px.looptime * a9.wQkJw(aO, 1)) / 1000;
      ax.currentTime = aI;
    };
    this.videoPlaying = function () {};
    this.videoEnded = function () {};
    this.play = function () {
      var Hh = GO;
      0;
      ay = true;
      az = false;
      ak.addClass("playing");
      ag.hideLoader();
      aN.start(pP * ag.nbLoop, false);
      aA.prepare(aC);
      aA.play(aI);
      aw.addClass("show");
      ax.play()
        .then(function () {
          var Hj = Hh;
          pN && ax.pause();
        })
        .catch((aO) => {
          throw new Error(aO);
        });
    };
    this.stop = function () {
      var Hk = GO;
      ak.removeClass("playing");
      pM && ag.found && ag.modeClick();
      ay && (aA.stop(true), aN.stop(true));
      ag.stopPredrop();
      0;
      ay = false;
      aw.removeClass("show");
      ax.pause();
    };
    this.pause = function () {
      var Hq = GO;
      ay && ax.pause();
      aN.pause();
    };
    this.resume = function () {
      var Hv = GO;
      ay && ax.play();
      aN.resume();
    };
    this.init();
  },
  mB = function (a6) {
    var Hw = yB,
      a7 = {
        ktELO: function (aF, aG) {
          return aF - aG;
        },
        DccCa: function (aF, aG) {
          return aF > aG;
        },
        PpSQX: function (aF, aG) {
          return aF - aG;
        },
        gMRnC: function (aF, aG) {
          return aF * aG;
        },
        pqhKx: function (aF, aG) {
          return aF + aG;
        },
        fUkpD: function (aF, aG) {
          return aF == aG;
        },
        MLFNl: function (aF, aG) {
          return aF == aG;
        },
      },
      a8,
      a9,
      ab,
      ag,
      ah,
      aj,
      ak,
      aq,
      av,
      aw,
      ax,
      ay = this,
      az = $("#" + a6)[0].getContext("2d"),
      aA = 2 * Math.PI,
      aB = Math.PI / 2,
      aC = false,
      aD = false,
      aE = 0;
    this.start = function (aF, aG) {
      var Hx = Hw;
      aq = n4() ? "#CCCCCC" : "#5A5A5A";
      az.strokeStyle = aq;
      aC = true;
      aD = false;
      ax = aG;
      aw = 100 / aF;
      av = gR();
    };
    this.stop = function (aF) {
      var Hy = Hw;
      {
        aC = false;
        if (aF) ay.clear();
        else {
          aD = true;
          a8 = ax ? 0 : 1;
        }
      }
    };
    this.pause = function () {
      var Hz = Hw;
      aE = gR();
    };
    this.resume = function () {
      var aF = gR() - aE;
      av += aF;
    };
    this.render = function () {
      var HA = Hw;
      if (aC || aD) {
        if (aC) {
          var aF = gR() - av;
          a9 = (aF * aw) / 100;
        } else aD && (a9 += 0.2 * a7.ktELO(a8, a9));
        a9 < 0.001 && (a9 = 0.001);
        a7.DccCa(a9, 0.999) && (a9 = 0.999);
        var aG = ax ? -aB : aA * a9 - aB,
          aH = ax ? aA * a9 - aB : -aB;
        ay.clear();
        az.beginPath();
        az.arc(ab, ag, aj, aG, aH, false);
        az.stroke();
        aD && (0.001 == a9 || 0.999 == a9) && ((aD = false), ay.clear());
      }
    };
    this.clear = function () {
      var HB = Hw;
      az.clearRect(
        a7.PpSQX(ab, aj) - ak / 2,
        ag - aj - ak / 2,
        a7.gMRnC(2, aj) + ak,
        a7.pqhKx(a7.gMRnC(2, aj), ak),
      );
    };
    this.init = function (aF, aG, aH, aI, aJ, aK) {
      var HC = Hw;
      ab = null == aF ? 0 : aF;
      ag = a7.fUkpD(null, aG) ? 0 : aG;
      ah = null == aH ? 1 : aH;
      aj = a7.MLFNl(null, aI) ? 18 : aI;
      ak = null == aJ ? 6 : aJ;
      aq = null == aK ? "#FFFFFF" : aK;
      az.lineWidth = ak;
      az.strokeStyle = aq;
      az.globalAlpha = ah;
    };
  },
  mC = function (a6, a7, a8) {
    var HD = yB,
      a9 = {
        IppRH: "open",
        quZZn: function (aC, aD) {
          return aC(aD);
        },
        PCKzf: function (aC, aD, aE) {
          return aC(aD, aE);
        },
        jmEAg: "replayTime",
        lnPto: "stop",
        ygkwn: function (aC, aD) {
          return aC / aD;
        },
        mIBDb: function (aC, aD) {
          return aC / aD;
        },
        pBEEc: function (aC, aD, aE) {
          return aC(aD, aE);
        },
        TAPGk: function (aC, aD) {
          return aC + aD;
        },
        CLZiW: "#reading-buffer",
      },
      ab,
      ag = this,
      ah = $(a6),
      aj = $(a9.CLZiW, ah),
      ak = oV.find("#t-spent"),
      aq = oV.find("#t-duration"),
      av = "00:00",
      aw = false,
      ax = 0,
      ay = "record",
      az = gQ(px.looptime * px.recmaxloop),
      aA = 0,
      aB = 0;
    this.minLoop = a7;
    this.maxLoop = a8;
    this.maxTime = 0;
    this.cntLoop = 0;
    this.bonusList = [];
    this.onLoopsFinished = gh;
    this.onLooping = gh;
    this.isFinished = function () {
      var HE = HD;
      return this.cntLoop == this.maxLoop;
    };
    this.isLastLoop = function () {
      var HF = HD;
      return this.cntLoop + 1 == this.maxLoop;
    };
    this.open = function (aC, aD) {
      var HG = HD;
      return (
        (ay = aC),
        ag.createRecordBlock(aD),
        (ag.cntLoop = 0),
        (ag.maxTime = "record" == ay ? az : gQ(ag.maxLoop * px.looptime)),
        aj.css({
          transform: "scaleX(0)",
        }),
        (av = "00:00"),
        ak.text(av),
        aq.text(" / " + ag.maxTime),
        (aA = 0),
        (aB = 100 / qb.maxLoop),
        ah.addClass(a9.IppRH),
        oV.addClass("fadeIn"),
        gx("replayTime", {
          state: "open",
          spent: av,
          duration: ag.maxTime,
        }),
        ag
      );
    };
    this.close = function () {
      var HH = HD;
      return (
        (ag.onLoopsFinished = gh),
        (ag.onLooping = gh),
        hF(ah, "open", "transform", function () {
          var HI = HH;
          aj.removeClass("progress");
          aj.css({
            transform: "scaleX(0)",
          });
          a9.quZZn($, "#reading-marker").empty();
          $("#reading-marker-bonus").empty();
          ag.bonusList = [];
        }),
        oV.removeClass("fadeIn cssdelay"),
        ag
      );
    };
    this.start = function () {
      var HJ = HD;
      return (
        (aw = true),
        (ag.cntLoop = 0),
        (ax = 0),
        ag.render(),
        (aA = Math.floor(ax + ab) / ag.maxLoop),
        aj.css({
          transform: "scaleX(" + aA / 100 + ")",
          "animation-duration": h8((ag.maxLoop * px.looptime) / 1000, 2) + "s",
        }),
        aj.addClass("progress"),
        a9.PCKzf(gx, a9.jmEAg, {
          state: "start",
          spent: av,
          duration: ag.maxTime,
        }),
        ag
      );
    };
    this.stop = function () {
      var HK = HD;
      return (
        (aw = false),
        gx("replayTime", {
          state: a9.lnPto,
          spent: av,
          duration: ag.maxTime,
        }),
        ag
      );
    };
    this.froze = function () {
      var HL = HD;
      aj.addClass("froze");
    };
    this.seek = function (aC) {
      var HM = HD;
      ag.cntLoop = aC;
      aj.removeClass("progress");
      hB(aj[0]);
      aj.css({
        transform: "scaleX(" + (aB * ag.cntLoop) / 100 + ")",
      });
      ag.render();
    };
    this.unfroze = function () {
      var HN = HD;
      aj.css({
        transform: "scaleX(" + a9.ygkwn(aB * ag.cntLoop, 100) + ")",
        "animation-duration":
          h8(a9.mIBDb((ag.maxLoop - ag.cntLoop) * px.looptime, 1000), 2) + "s",
      });
      aj.removeClass("froze").addClass("progress");
    };
    this.openBig = function () {
      var HO = HD;
      "MgJzJ" === "gQTrG"
        ? (a8.createEvent("TouchEvent"), (a9 = true))
        : ah.addClass("seeking");
    };
    this.openNormal = function () {
      var HP = HD;
      ah.removeClass("seeking");
    };
    this.loop = function () {
      var HQ = HD;
      return (
        ag.cntLoop++,
        (ax += ab),
        ag.isFinished()
          ? ag.onLoopsFinished && ag.onLoopsFinished()
          : ag.onLooping && ag.onLooping(),
        ag
      );
    };
    this.render = function () {
      var HR = HD;
      if (aw) {
        ab = s6;
        var aC = gQ(t3() + pP * ag.cntLoop);
        av != aC &&
          ((av = aC),
          ak.text(av),
          a9.pBEEc(gx, "replayTime", {
            state: "render",
            spent: av,
            duration: ag.maxTime,
          }));
      }
    };
    this.createRecordBlock = function (aC) {
      var HS = HD;
      var aF = "record" == ay ? "#D20A0A" : pD ? "#2C86FE" : "#36B460",
        aG = "record" == ay ? h8(ag.minLoop / ag.maxLoop, 2) : 0;
      $("#reading-block", ah).css({
        transform: a9.TAPGk("scale(" + aG, ", 1)"),
      });
      $(oV).css({
        color: aF,
      });
      aj.css({
        "background-color": aF,
      });
      if (true === aC) {
        var aH = "",
          aI = 100 / ag.maxLoop,
          aJ = 0;
        for (aJ = 0; aJ < ag.maxLoop; aJ++)
          aH += "<div class='marker' style='left:" + aI * aJ + "%'></div>";
        $("#reading-marker").html(aH);
        aH = "";
        0;
        for (aJ = 0; aJ < ag.bonusList.length; aJ++) {
          aH +=
            "<div class='marker' style='left:" +
            aI * ag.bonusList[aJ].loopIndex +
            "%; width:" +
            aI +
            "%'></div>";
        }
        $("#reading-marker-bonus").html(aH);
      }
    };
    this.createRecordBlock();
  },
  mD = function (a6) {
    var HT = yB,
      a7,
      a8 = a6 || gh,
      a9 = false;
    function ab(ag) {
      a8();
      a7 = requestAnimationFrame(ab);
    }
    this.start = function () {
      !a9 && ((a9 = true), ab());
    };
    this.stop = function () {
      a9 && ((a9 = false), cancelAnimationFrame(a7));
    };
  },
  mE = {
    $bt: null,
    $svg: null,
    xlink: "",
    add: function (a6) {
      var HU = yB;
      hz(a6) &&
        ((this.$bt = a6),
        (this.$svg = this.$bt.find("svg use")),
        this.$svg.length > 0 &&
          ("gKMwk" === "vzKSL"
            ? (a8(), a9.close())
            : ((this.xlink = this.$svg.attr("xlink:href")),
              this.$svg.attr("xlink:href", "#ic-loader"))),
        this.$bt.addClass("spin"));
    },
    reset: function () {
      var HV = yB;
      hz(this.$bt) && this.$bt.removeClass("spin");
      hz(this.$svg) &&
        this.$svg.length > 0 &&
        this.$svg.attr("xlink:href", this.xlink);
      this.$bt = null;
      this.$svg = null;
      this.xlink = "";
    },
  };
function mF(a6) {
  var HW = yB,
    a7 = {
      XLScu: "xlink:href",
      uGjyP: "ANOdw",
      ZrJlm: "ontouch",
    },
    a8 = a6,
    a9 = a8.find("svg"),
    ab = a9.find("use"),
    ag = ab.attr("xlink:href"),
    ah = false,
    aj = false;
  return (
    (a8.addSpinner = function () {
      var HX = HW;
      return (
        !ah &&
          ((ah = true), ab.attr(a7.XLScu, "#ic-loader"), a9.addClass("spin")),
        a8
      );
    }),
    (a8.removeSpinner = function () {
      var HY = HW;
      if ("ANOdw" === a7.uGjyP)
        return (
          ah &&
            ((ah = false), ab.attr("xlink:href", ag), a9.removeClass("spin")),
          a8
        );
      else {
        a8.stop(true);
        a9 = false;
      }
    }),
    (a8.addTouchAnimation = function () {
      var HZ = HW;
      return (
        aj && a8.removeClass("ontouch").get(0).offsetHeight,
        (aj = true),
        a8.addClass("ontouch").one(iF, function (ak) {
          var I0 = HZ;
          a8.removeClass(a7.ZrJlm);
          aj = false;
        }),
        a8
      );
    }),
    a8
  );
}
function mG(a6) {
  var I1 = yB,
    a7,
    a8 = this;
  return (
    (this.id = a6),
    (this.div = document.getElementById(a6)),
    (this.context = this.div.getContext("2d")),
    (this.saveImage = function () {
      var I2 = I1;
      try {
        a7 = a8.context.getImageData(0, 0, a8.div.width, a8.div.height);
      } catch (a9) {}
    }),
    (this.showImage = function () {
      var I3 = I1;
      a7 && (a8.clear(), a8.context.putImageData(a7, 0, 0));
    }),
    (this.clear = function () {
      var I4 = I1;
      a8.context.clearRect(0, 0, a8.div.width, a8.div.height);
    }),
    this
  );
}
var mH = [],
  mI = [],
  mJ = -1,
  mK = -1,
  mL = null,
  mM = null;
function mN() {
  var I5 = yB;
  mO();
  document.addEventListener("keydown", mP, false);
  $(document).on(j8.down, mU);
}
function mO() {
  var I6 = yB;
  document.removeEventListener("keydown", mP, false);
  $(document).off(j8.down, mU);
}
function mP(a6) {
  var I7 = yB,
    a7 = {
      ilxqk: function (a9, ab) {
        return a9 + ab;
      },
      hFAGK: function (a9, ab) {
        return a9 === ab;
      },
      xeTYa: "kmwyu",
    },
    a8 = a6.key.toLowerCase();
  if (a6.shiftKey && 9 == a6.keyCode);
  else {
    9 == a6.keyCode && a6.preventDefault();
    27 == a6.keyCode && a6.preventDefault();
    38 == a6.keyCode && a6.preventDefault();
    40 == a6.keyCode && a6.preventDefault();
    if (!$("input").is(":focus")) {
      if (a7.hFAGK("kmwyu", a7.xeTYa)) {
        13 == a6.keyCode && a6.preventDefault();
        37 == a6.keyCode && a6.preventDefault();
        39 == a6.keyCode && a6.preventDefault();
      } else return a7.ilxqk(this.cntLoop, 1) == this.maxLoop;
    }
    mQ(a8);
  }
}
function mQ(a6) {
  var I8 = yB,
    a7 = {
      AIfid: function (ab, ag) {
        return ab + ag;
      },
      dYLCW: function (ab, ag) {
        return ab(ag);
      },
      uZhnQ: ".img",
      NudyB: function (ab, ag) {
        return ab !== ag;
      },
      cDfBH: "input[type=text]",
      Rczci: function (ab, ag, ah) {
        return ab(ag, ah);
      },
      lDGdW: "mix",
      WjJfJ: "bonus",
      UkVAL: "HVlKU",
      IiRUE: "action",
      VbWzX: function (ab) {
        return ab();
      },
      UVQYc: ":focus",
      uAdnr: function (ab, ag) {
        return ab == ag;
      },
      rmiUP: "#pop-info #pop-merch .bt",
      npewJ: "tab-language",
      HzTSH: "#pop-param #pop-setting .bt-onoff, #pop-param #pop-setting .bt",
      eucYW: "modlist",
      EUWoi: ".bt:not(.icon)",
      Uqgwg: function (ab, ag) {
        return ab == ag;
      },
      JZEnI: function (ab, ag) {
        return ab == ag;
      },
    };
  if (nV.hasClass("show") || "0" != nX.css("opacity")) return false;
  if (" " != a6 && p2 && pL && pN) return false;
  if ("escape" == a6) {
    $("input").is(":focus") && mW();
    if ((mL && mL.length) || (oW && oW.isOpen())) {
      if ("mlHcM" === a7.UkVAL) {
        a8 /= 1024;
        a9++;
      } else return (mU(), false);
    }
    if (oX && oX.isOpen()) oX.close();
    else {
      if (oZ && oZ.isOpen()) oZ.close();
      else {
        if (oY && oY.isOpen())
          oY.$popup.hasClass(a7.IiRUE) || oY.$popup.hasClass("action-back")
            ? oY.$icon.trigger(j8.down)
            : oY.close();
        else {
          if (p0 && p0.isOpen()) p0.close();
          else {
            if (p1 && p1.isOpen()) p1.close();
            else {
              if (u7 && u7.isOpen() && u7.is(":visible") && !u8) u7.close();
              else {
                if (u7 && u7.isOpen() && u7.is(":visible") && u8) {
                  mM = u8;
                  u8.trigger(j8.down).trigger(j8.up);
                } else nK();
              }
            }
          }
        }
      }
    }
    return false;
  }
  if ("tab" == a6 && $("input").is(":focus")) return (mW(), mR(), false);
  if ("enter" == a6 && mL && mL.length) {
    if ($("input").is(a7.UVQYc)) {
      mW();
      mR();
      ("text" == mL[0].type || "email" == mL[0].type) && mL.focus();
    } else mV();
    return false;
  }
  if (" " == a6 && pL && pM) return (oU.trigger(j8.down), false);
  if (
    !$("input").is(":focus") &&
    ["tab", "arrowright", "arrowdown", "arrowleft", "arrowup"].some((ag) =>
      a6.includes(ag),
    )
  ) {
    mH = [];
    if (oW && oW.isOpen())
      $("#pop-dialog .bt").each(function (ag) {
        var I9 = I8;
        mH.push({
          toFocus: $(this),
        });
      });
    else {
      if (oX && oX.isOpen()) {
        oX.$popup.find(".bt:not(.icon)").each(function (ag) {
          var Ib = I8;
          mH.push({
            toFocus: $(this),
          });
        });
        mH.push({
          toFocus: oX.$icon,
        });
      } else {
        if (oZ && oZ.isOpen()) {
          $("#pop-info .box-tab .tab").each(function (ag) {
            var Ig = I8;
            mH.push({
              toFocus: $(this),
            });
          });
          if ("tab-follow" == oZ.$popup.find(".tab.active").attr("id"))
            $("#pop-info #pop-follow .bt").each(function (ag) {
              var Ih = I8;
              mH.push({
                toFocus: $(this),
              });
            });
          else
            a7.uAdnr("tab-merch", oZ.$popup.find(".tab.active").attr("id")) &&
              ($(a7.rmiUP).each(function (ag) {
                var Ij = I8;
                mH.push({
                  toFocus: $(this),
                });
              }),
              mH.push({
                toFocus: $("#pop-info #pop-merch #img-shop"),
              }));
        } else {
          if (oY && oY.isOpen() && "safe-code" == oY.getName()) {
            oY.$popup.find(".bt:not(.icon)").each(function (ag) {
              mH.push({
                toFocus: $(this),
              });
            });
            mH.push({
              toFocus: oY.$icon,
            });
          } else {
            if (oY && oY.isOpen() && "convert-mix" == oY.getName()) {
              var a8 = oY.$popup.find("#bt-save-file");
              mH.push({
                toFocus: a8,
                onEnter: function () {
                  var Ik = I8;
                  a8[0].click();
                },
              });
              mH.push({
                toFocus: oY.$icon,
              });
            } else {
              if (oY && oY.isOpen()) {
                oY.$popup
                  .find(".formzone .formline:visible input")
                  .each(function (ag) {
                    var Iq = I8,
                      ah = $(this);
                    mH.push({
                      toFocus: ah,
                      onEnter: function () {
                        var Iv = Iq;
                        ah.focus();
                        "text" == ah[0].type &&
                          ah[0].setSelectionRange(
                            ah.val().length,
                            ah.val().length,
                          );
                      },
                    });
                  });
                mH.push({
                  toFocus: oY.$popup.find(".bt-onofftext"),
                });
                oY.$popup.find(".bt").each(function (ag) {
                  var Iw = I8;
                  mH.push({
                    toFocus: $(this),
                  });
                });
              } else {
                if (p0 && p0.isOpen()) {
                  $("#pop-param .box-tab .tab").each(function (ag) {
                    mH.push({
                      toFocus: $(this),
                    });
                  });
                  "tab-tuto" == p0.$popup.find(".tab.active").attr("id")
                    ? $("#pop-param #pop-tuto .bt").each(function (ag) {
                        var Iy = I8,
                          ah = {
                            rNhGp: function (aj, ak) {
                              var Ix = a5;
                              return a7.AIfid(aj, ak);
                            },
                            UybtP: function (aj, ak) {
                              return aj + ak;
                            },
                          };
                        "EUkwI" === "FEEYw"
                          ? ((av.soundA = aw.name + "_a"),
                            (ax.soundB = ay.uniqsnd
                              ? ah.rNhGp(az.name, "_a")
                              : ah.UybtP(aA.name, "_b")),
                            (aB.anime = ah.UybtP(aC.name, ".png")),
                            (aD.animeData = aE.name + ".json"))
                          : mH.push({
                              toFocus: $(this),
                            });
                      })
                    : a7.npewJ == p0.$popup.find(".tab.active").attr("id")
                      ? $("#pop-param #pop-language .bt").each(function (ag) {
                          mH.push({
                            toFocus: $(this),
                          });
                        })
                      : "tab-setting" ==
                          p0.$popup.find(".tab.active").attr("id") &&
                        $(a7.HzTSH).each(function (ag) {
                          var Iz = I8;
                          mH.push({
                            toFocus: $(this),
                          });
                        });
                } else {
                  if (p1 && p1.isOpen())
                    $("#pop-switch .vicon:not(.open)").each(function (ag) {
                      var IA = I8;
                      mH.push({
                        toFocus: $(this).find(a7.uZhnQ),
                        onEnter: () => {
                          var IB = IA;
                          $(this).trigger(j8.up);
                        },
                      });
                    });
                  else {
                    if (u7 && u7.isOpen() && u7.is(":visible")) {
                      if (u8)
                        u8.find(".box-action .bt").each(function (ag) {
                          mH.push({
                            toFocus: $(this),
                          });
                        });
                      else {
                        $(".tabbox .tab", u7).each(function (ag) {
                          mH.push({
                            toFocus: $(this),
                          });
                        });
                        var a9 = $(".pagebox.show", u7);
                        a9.find(".tab-filter:visible")
                          .find(".bt")
                          .each(function (ag) {
                            var IC = I8;
                            mH.push({
                              toFocus: $(this),
                            });
                          });
                        a9.find(".formline input[type=text]").length &&
                          (mH.push({
                            toFocus: a9.find(".formline input[type=text]"),
                            onEnter: function () {
                              var ID = I8;
                              a9.find(".formline input").focus();
                            },
                          }),
                          mH.push({
                            toFocus: a9.find(".bt.search"),
                          }));
                        a7.eucYW === u7.attr("id") &&
                          mH.push({
                            toFocus: u7.find("input[type=text]"),
                            onEnter: function () {
                              var IE = I8,
                                ag = {
                                  XjRlE: "animateFadeOut",
                                };
                              if (a7.NudyB("DNAoq", "DNAoq")) {
                                if (az.hasClass("visible")) {
                                  aN.removeClass().addClass("show");
                                  aO[0].offsetHeight;
                                  if (aP.hasClass("bottomSlide")) {
                                    aZ.removeClass("bottomSlide");
                                    b0.one(b1, function () {
                                      var IF = IE;
                                      b5.addClass("animateFadeOut").one(b6, b7);
                                    });
                                  } else aW.addClass(ag.XjRlE).one(aX, aY);
                                } else aM();
                              } else u7.find(a7.cDfBH).focus();
                            },
                          });
                        u7.$scrollbox
                          .find(".boxline .line")
                          .each(function (ag) {
                            var IG = I8;
                            {
                              var ah = $(this);
                              mH.push({
                                toFocus: ah,
                                onEnter: function () {
                                  ah.trigger(j8.down).trigger(j8.up);
                                },
                              });
                            }
                          });
                      }
                    } else {
                      if (p2)
                        p2 && !pL
                          ? $("#home .bt").each(function (ag) {
                              var IH = I8;
                              "kAjdr" !== "kAjdr"
                                ? (a8.setItem("visit_modlist", true), a9())
                                : mH.push({
                                    toFocus: $(this),
                                  });
                            })
                          : p2 &&
                            pL &&
                            ($("#game #box-top #box-bt").hasClass("open")
                              ? $("#game #box-bt1 .bt").each(function (ag) {
                                  mH.push({
                                    toFocus: $(this),
                                  });
                                })
                              : mH.push(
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
                        $("#page-splash .bt").each(function (ag) {
                          var II = I8;
                          "GkETl" !== "GkETl"
                            ? ((ak = false),
                              aq.start(),
                              (av.onLoopsFinished = () => {
                                aB();
                              }),
                              (ax.onLooping = () => {
                                var IJ = II;
                                aB.loop();
                              }),
                              az.start(),
                              aA(a7.lDGdW, "start_recording"))
                            : mH.push({
                                toFocus: $(this),
                              });
                        });
                        $("#page-splash #sp-select .vicon:not(.open)").each(
                          function (ag) {
                            var IK = I8;
                            mH.push({
                              toFocus: $(this).find(".img"),
                              onEnter: () => {
                                $(this).trigger(j8.up);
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
    ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "backspace"].some((ag) =>
      a6.includes(ag),
    )
  ) {
    if (!oY || !oY.isOpen() || "safe-code" != oY.getName()) return false;
    mH = [];
    oY.$popup.find(a7.EUWoi).each(function () {
      mH.push({
        toFocus: $(this),
      });
    });
    mH.push({
      toFocus: oY.$icon,
    });
    if (a7.Uqgwg("1", a6)) {
      mH[0].toFocus.trigger(j8.down);
      mK = 0;
    } else {
      if ("2" == a6) {
        mH[1].toFocus.trigger(j8.down);
        mK = 1;
      } else {
        if ("3" == a6) {
          mH[2].toFocus.trigger(j8.down);
          mK = 2;
        } else {
          if ("4" == a6) {
            mH[3].toFocus.trigger(j8.down);
            mK = 3;
          } else {
            if ("5" == a6) {
              mH[4].toFocus.trigger(j8.down);
              mK = 4;
            } else {
              if ("6" == a6) {
                mH[5].toFocus.trigger(j8.down);
                mK = 5;
              } else {
                if ("7" == a6) {
                  mH[6].toFocus.trigger(j8.down);
                  mK = 6;
                } else {
                  if ("8" == a6) {
                    mH[7].toFocus.trigger(j8.down);
                    mK = 7;
                  } else {
                    if (a7.JZEnI("9", a6)) {
                      mH[8].toFocus.trigger(j8.down);
                      mK = 8;
                    } else {
                      if ("0" == a6) {
                        mH[9].toFocus.trigger(j8.down);
                        mK = 9;
                      } else
                        "backspace" == a6 &&
                          oY.$popup.find(".text").text("_ _ _ _");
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
  if (mH.length) {
    {
      !mY((mH = n0(mH)), mI) &&
        ((mI = [...mH]), mL && mL.removeClass("focused"), (mJ = -1));
      mM && u7 && u7.isOpen() && u7.is(":visible") && (mK = mZ(mM));
      mM = null;
      if (mK >= 0) {
        mJ = mK;
        mK = -1;
        mT();
      } else
        ["tab", "arrowright", "arrowdown"].some((ag) => a6.includes(ag))
          ? mR()
          : ["arrowleft", "arrowup"].some((ag) => a6.includes(ag)) && mS();
    }
  }
}
function mR() {
  mJ = ++mJ > mH.length - 1 ? 0 : mJ;
  n2();
  mT();
}
function mS() {
  var IL = yB;
  mJ = --mJ < 0 ? mH.length - 1 : mJ;
  n2(true);
  mT();
}
function mT() {
  var IM = yB;
  mL && (mL.removeClass("focused"), (mL = null));
  mH.length > 0 && (mL = mH[mJ].toFocus).addClass("focused");
}
function mU(a6) {
  var IN = yB;
  if (a6 && 3 == a6?.["isTrigger"]) return false;
  mL && mL.removeClass("focused");
  mL = null;
  mH = [];
  mJ = -1;
}
function mV() {
  var IO = yB,
    a6 = {
      RqTDG: function (a8, a9) {
        return a8(a9);
      },
      kFyIg: "events",
    };
  if (
    hz(mL) &&
    hz(mH[mJ]) &&
    !mL.hasClass("disabled") &&
    !mL.hasClass("disable")
  ) {
    if (hz(mH[mJ].onEnter)) mH[mJ].onEnter();
    else {
      var a7 = mH[mJ].toClick || mH[mJ].toFocus;
      null != $._data(a7[0], a6.kFyIg)
        ? $._data(a7[0], "events").click
          ? a7.trigger("click")
          : a7.trigger(j8.down)
        : a7[0].dispatchEvent(new Event(j8.down));
    }
  }
}
function mW() {
  var IP = yB;
  u7 && u7.find(".poplist form input[type=text]").trigger("blur");
  document && document.activeElement && document.activeElement.blur();
}
function mX() {
  var IQ = yB;
  if (j9) {
    var a6 = false;
    document.addEventListener("focusin", function () {
      a6 = true;
    });
    document.addEventListener("focusout", function () {
      a6 = false;
      setTimeout(function () {
        var IR = a5;
        a6 || window.scrollTo(0, 0);
      }, 250);
    });
  }
}
function mY(a6, a7) {
  var IS = yB;
  if (a6.length !== a7.length) return false;
  for (let a8 = 0; a8 < a6.length; a8++)
    if (a6[a8].toFocus[0] !== a7[a8].toFocus[0]) return false;
  return true;
}
function mZ(a6) {
  var IT = yB;
  for (let a7 = 0; a7 < mH.length; a7++)
    if (a6[0] == mH[a7].toFocus[0]) return a7;
  return -1;
}
function n0(a6) {
  var IU = yB,
    a7 = {
      FKuuw: function (ab, ag) {
        return ab(ag);
      },
    },
    a8 = [];
  for (var a9 in a6) n1(a6[a9]) && a8.push(a6[a9]);
  return a8;
}
function n1(a6) {
  var IV = yB,
    a7 = {
      maJwo: function (a9, ab) {
        return a9(ab);
      },
      YNxqt: "none",
      eIzli: ":visible",
    };
  if (hz(a6)) {
    var a8 = hz(a6.toClick) ? a6.toClick : a6.toFocus;
    return (
      !!a8.length &&
      "0" != a8.css("opacity") &&
      "hidden" != a8.css("visibility") &&
      a7.YNxqt != a8.css("display") &&
      !!a8.is(a7.eIzli)
    );
  }
  return false;
}
function n2(a6) {
  var IW = yB,
    a7 = {
      SCxZE: ":visible",
    };
  if (!u8 && u7 && u7.isOpen() && u7.is(a7.SCxZE)) {
    var a8 = u7.$scrollbox.find(".boxline .line.focused");
    if (a8.length) {
      var a9 = a8.index();
      if (a9 > 0) {
        var ab = a8.height(),
          ag = a9 * ab;
        ag = a6 ? ag - 2 * ab : ag;
        u7.$scrollbox[0].scroll({
          top: ag,
          left: 0,
          behavior: "smooth",
        });
      }
    }
  }
}
function n3() {
  var IX = yB,
    a6 = {
      ARZHS: "safemode",
      VLJhK: "#pop-setting #param-safe .bt-onoff",
    };
  iD && j9 && $("#home-bt-fs").hide();
  n6() && $("#pop-setting #param-hdef .bt-onoff").addClass("active");
  n4() &&
    ($("body").addClass("darkmode"),
    $("#pop-setting #param-dark .bt-onoff").addClass("active"));
  n5() &&
    ($("body").addClass(a6.ARZHS),
    $("#pop-setting #param-safe .bt-onoff").addClass("active"));
  $("#pop-setting #param-hdef .bt-onoff")
    .on(j8.down, n9)
    .parent()
    .find(".ic-info")
    .on(j8.down, ng);
  $("#pop-setting #param-reset .bt")
    .on(j8.down, nh)
    .parent()
    .find(".ic-info")
    .on(j8.down, nj);
  $("#pop-setting #param-import-mod .bt")
    .on("click", nv)
    .parent()
    .find(".ic-info")
    .on(j8.down, nx);
  $("#pop-setting #param-import-mod input#inputZipLocalMod").on("change", nw);
  $("#pop-setting #param-dark .bt-onoff").on(j8.down, ny);
  $(a6.VLJhK).on(j8.down, nA).parent().find(".ic-info").on(j8.down, nE);
  px &&
    px.format &&
    $("#pop-setting .text.mini").html(
      $("#pop-setting .text.mini").html() +
        " [ " +
        px.name +
        " | " +
        px.format.join(" | ") +
        " ]",
    );
}
function n4() {
  var IY = yB;
  return (
    !(null == nQ.getItem("param-dark") && !$("body").hasClass("darkmode")) &&
    ("true" == nQ.getItem("param-dark") || $("body").hasClass("darkmode"))
  );
}
function n5() {
  var IZ = yB;
  return null != nQ.getItem("param-safe");
}
function n6() {
  var J0 = yB;
  return null != nQ.getItem("param-hdef") && "on" == nQ.getItem("param-hdef");
}
function n7() {
  var J1 = yB,
    a6 = {
      ydWrO: "#pop-setting #param-hdef .bt-onoff",
    };
  nQ.setItem("param-hdef", "on");
  $(a6.ydWrO).addClass("active");
}
function n8() {
  var J2 = yB;
  nQ.setItem("param-hdef", "off");
  $("#pop-setting #param-hdef .bt-onoff").removeClass("active");
}
function n9(a6) {
  var J3 = yB,
    a7 = {
      BPEdg: function (a8) {
        return a8();
      },
    };
  a6 && a6.preventDefault();
  n6() ? n8() : n7();
  $("#fade-all").addClass("black");
  hE($("#fade-all"), "fadeIn", "opacity", function () {
    var J4 = J3;
    location.reload();
  });
}
function nb() {
  var J5 = yB,
    a6 = {
      JxFEZ: "disable",
    };
  $("#pop-setting #param-hdef .bt-onoff").addClass(a6.JxFEZ);
}
function ng(a6) {
  var J6 = yB;
  a6.preventDefault();
  var a7 = n6() ? lN("bt.exitModeHD") : lN("bt.enterModeHD");
  oW.open(a7, "", [lN("bt.gotit")], []);
}
function nh(a6) {
  var J7 = yB,
    a7 = {
      mpnFV: "-popup-bonus-unlock",
    };
  a6.preventDefault();
  nQ.removeItem("popupDragViewed");
  for (const [a8, a9] of Object.entries(nQ.getAllItem())) {
    a8.match("-popup-bonus-next") && nQ.removeItem(a8);
    a8.match(a7.mpnFV) && nQ.removeItem(a8);
    a8.match("-bonus-complete") && nQ.removeItem(a8);
  }
  p2
    ? hE($("#fade-all"), "fadeIn", "opacity", function () {
        var J8 = J7;
        window.location.reload();
      })
    : $(a6.currentTarget).addClass("disable");
}
function nj(a6) {
  var J9 = yB,
    a7 = {
      IUMkF: function (a8, a9) {
        return a8(a9);
      },
      Sftgx: "bt.gotit",
    };
  a6.preventDefault();
  oW.open(lN("pop.paramResetInfoText"), "", [lN(a7.Sftgx)], []);
}
function nk(a6) {
  var Jb = yB,
    a7 = a6 || px.version;
  nQ.removeItem("v" + a7 + "-popup-bonus-next");
  nQ.removeItem("v" + a7 + "-popup-bonus-unlock");
  nQ.removeItem("v" + a7 + "-bonus-complete");
}
function nq() {
  var Jg = yB,
    a6 = px.version;
  nQ.setItem("v" + a6 + "-popup-bonus-next", "ok");
  nQ.setItem("v" + a6 + "-popup-bonus-unlock", "ok");
  nQ.setItem("v" + a6 + "-bonus-complete", "2");
  hE($("#fade-all"), "fadeIn", "opacity", function () {
    var Jh = Jg;
    window.location.reload();
  });
}
function nv() {
  var Jj = yB,
    a6 = {
      RgbqG: function (a8) {
        return a8();
      },
      nZihH: function (a8, a9) {
        return a8(a9);
      },
      foFeF: "disable with-icn spin",
    },
    a7 = $(this);
  a7.addClass(a6.foFeF);
  a7.find(".bck").prepend(
    "<svg class='svg-box col-version'><use xlink:href='#ic-loader'></use></svg>",
  );
  window.electron && window.showDirectoryPicker
    ? oW.open(
        "What type of Mod files do you want to import?",
        "",
        [lN("bt.cancel"), "Folder", "ZIP file"],
        [
          () => {
            var Jk = Jj;
            oW.close();
          },
          () => {
            var Jm = Jj;
            wY();
            oW.close();
          },
          () => {
            var Jq = Jj;
            document.getElementById("inputZipLocalMod").click();
            oW.close();
          },
        ],
      )
    : document.getElementById("inputZipLocalMod").click();
  setTimeout(() => {
    var Jv = Jj;
    a7.removeClass("disable with-icn spin");
    a7.find(".bck svg").remove();
  }, 2000);
}
function nw(a6) {
  var Jw = yB;
  wX(a6.target.files[0]);
  document.querySelector(
    "#pop-setting #param-import-mod input#inputZipLocalMod",
  ).value = "";
}
function nx(a6) {
  var Jx = yB,
    a7 = {
      ubQNM: "bt.gotit",
    };
  a6.preventDefault();
  oW.open(
    "As a modder, you can import a local mod to test it before submit it to us",
    "",
    ["How to mod", lN(a7.ubQNM)],
    [wQ],
  );
}
function ny(a6) {
  var Jy = yB;
  a6.preventDefault();
  n4()
    ? (nQ.setItem("param-dark", false),
      nS.removeClass("darkmode"),
      $("#pop-setting #param-dark .bt-onoff").removeClass("active"))
    : (nQ.setItem("param-dark", true),
      nS.addClass("darkmode"),
      $("#pop-setting #param-dark .bt-onoff").addClass("active"));
}
var nz = "";
function nA(a6) {
  var Jz = yB;
  a6.preventDefault();
  nD();
}
function nB(a6) {
  var JA = yB;
  nQ.setItem("param-safe", a6);
  nS.addClass("safemode");
  $("#pop-setting #param-safe .bt-onoff").addClass("active");
  iR && gI();
}
function nC() {
  var JB = yB;
  nQ.removeItem("param-safe");
  nS.removeClass("safemode");
  $("#pop-setting #param-safe .bt-onoff").removeClass("active");
}
function nD() {
  var JC = yB,
    a6 = {
      vTOVe: function (a7, a8) {
        return a7 === a8;
      },
      cVIUn: function (a7) {
        return a7();
      },
      MQAJh: ".bt-number",
    };
  oY.open({
    name: "safe-code",
    icntype: "action",
    content: function () {
      var JD = JC;
      return (
        "<div class='title'>" +
        (n5() ? lN("txt.codeEnter") : lN("txt.codeChoose")) +
        "</div>\n\t\t\t\t<div class='text'>_ _ _ _</div>\n\t\t\t\t<div class='content'>\n\t\t\t\t\t<div class='bt bt-round bt-soft bt-number'><div class='bck'><div class='txt'>1</div></div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt bt-round bt-soft bt-number'><div class='bck'><div class='txt'>2</div></div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt bt-round bt-soft bt-number'><div class='bck'><div class='txt'>3</div></div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt bt-round bt-soft bt-number'><div class='bck'><div class='txt'>4</div></div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt bt-round bt-soft bt-number'><div class='bck'><div class='txt'>5</div></div><div class='hitzone'></div></div><br>\n\t\t\t\t\t<div class='bt bt-round bt-soft bt-number'><div class='bck'><div class='txt'>6</div></div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt bt-round bt-soft bt-number'><div class='bck'><div class='txt'>7</div></div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt bt-round bt-soft bt-number'><div class='bck'><div class='txt'>8</div></div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt bt-round bt-soft bt-number'><div class='bck'><div class='txt'>9</div></div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt bt-round bt-soft bt-number'><div class='bck'><div class='txt'>0</div></div><div class='hitzone'></div></div><br>\n\t\t\t\t\t<br>\n\t\t\t\t\t<div class='bt bt-light' id='bt-valid-code'><div class='bck'><div class='txt'>" +
        lN("bt.ok") +
        "</div></div><div class='hitzone'></div></div>\n\t\t\t\t</div>"
      );
    },
    onBoxOpenEnd: function () {
      var JE = JC,
        a7 = {
          WkuvO: "ontouch",
          KhBBo: function (a9, ab) {
            return a9(ab);
          },
          wVEdA: ".text",
          vwJGI: function (a9) {
            var JF = JE;
            return a9();
          },
        },
        a8 = "";
      n5();
      nz = "";
      oY.$icon.on(j8.down, oY.close);
      oY.$popup.find(a6.MQAJh).on(j8.down, function (a9) {
        var JG = JE;
        a9.preventDefault();
        var ab = oY.$popup.find(".text"),
          ag = ab.text(),
          ah = ag.indexOf("_");
        ah > -1 && ab.text(ag.replaceAt(ah, $(this).text()));
        "20090915" == (a8 += $(this).text()) &&
          oW.open(
            "Do you really want to clear all caches and local files?",
            "",
            ["No", "Yes"],
            [oW.close, nH],
          );
        if (
          n5() &&
          ("15092009" == (nz += $(this).text()) ||
            ab.text().replace(/ /g, "") == nQ.getItem("param-safe"))
        ) {
          if (a6.vTOVe("VuQki", "VuQki")) {
            nC();
            oY.close();
          } else {
            aw = (ax = ay()).length;
            var ak = 0;
            for (az = 0; aA < aB; aC++) {
              var aq = aH[aI];
              aq.getLoop() > 7 && ++ak < aJ && aK(aq, 0);
            }
          }
        }
        $(this).hasClass("ontouch") &&
          $(this).removeClass("ontouch").get(0).offsetHeight;
        $(this)
          .addClass("ontouch")
          .one(iF, function (ak) {
            var JH = JG;
            $(ak.target).removeClass(a7.WkuvO);
          });
      });
      oY.$popup.find("#bt-valid-code").on(j8.down, function (a9) {
        var JI = JE,
          ab = oY.$popup.find(a7.wVEdA).text().replace(/ /g, "");
        if (-1 == ab.indexOf("_")) {
          if (n5()) {
            if (ab == nQ.getItem("param-safe")) {
              a7.vwJGI(nC);
              oY.close();
            } else
              oY.$popup
                .find(".text")
                .addClass("shake")
                .one(iF, function (ag) {
                  var JJ = JI;
                  nz = "";
                  $(ag.target).text("_ _ _ _").removeClass("shake");
                });
          } else {
            nB(ab.replace(/ /g, ""));
            iR
              ? hE($("#fade-all"), "fadeIn", "opacity", function () {
                  var JK = JI;
                  window.location.href = "index." + iL.htmlExt;
                })
              : oY.close();
          }
        } else
          oY.$popup
            .find(".text")
            .addClass("shake")
            .one(iF, function (ag) {
              var JL = JI;
              "uohpC" === "qyPnE"
                ? (a8.$icon.off(), a9.$popup.find(".bt").off())
                : $(ag.target).removeClass("shake");
            });
      });
    },
    onBoxCloseStart: function () {
      var JM = JC;
      oY.$icon.off();
      oY.$popup.find(".bt").off();
    },
  });
}
function nE(a6) {
  var JN = yB;
  a6.preventDefault();
  oW.open(lN("pop.paramSafeInfoText"), "", [lN("bt.gotit")], []);
}
function nF(a6) {}
function nG(a6) {}
async function nH() {
  var JO = yB;
  window.electron && electron.ipc.clearCache();
  localStorage && localStorage.clear();
  (window.electron || window.cordova) &&
    (await tx({
      path: "incredimods",
      file: "",
    }).catch((a6) => {}),
    await tx({
      path: "",
      file: "incrediboxuser.json",
    }).catch((a6) => {}));
  gJ(true);
}
function a4() {
  var VV = [
    "JkSuK",
    "4|2|3|0|1",
    "bt.fullscreenOff",
    "Cumulor",
    "bonus[playing='true']",
    ".rating .bul",
    "bEiqg",
    "save-form",
    "HVlKU",
    "<div class='stat'>",
    "13_clav",
    "CSUhg",
    "isiOSAppOnMac",
    "txt.wantAllFeature",
    "#008EFF",
    "effet2_tucati",
    "sprEyelid2Y",
    "#pointe-box",
    "</div>\n\t\t\t\t\t\t\t\t\t<div class='label'>",
    "BmTrv",
    "#pop-info #pop-merch .title#shop",
    "download-mod",
    "backgroundPosition",
    "gautS",
    "sprHeight",
    "<div class='bt-store' id='bt-getapp'><div class='bck appstore'></div></div>",
    "focused",
    "audio files missing",
    "');\n\t\t\t--url-title-svg: url('data:image/svg+xml,",
    "effet4_tululou",
    "feature not supported",
    "listWeek",
    "QyBeh",
    "native.keyboardhide",
    "timer-",
    "supported",
    "pauseAll",
    "#AE4619",
    "NSeBv",
    "kKYVk",
    "modeSafe",
    "ph4/api.php?q=mix-search",
    "ZDBUY",
    "auNfv",
    "all",
    "\n\t\t\t\t\t<br>Lang : ",
    "#pop-follow #bt-rating",
    "8_screw",
    "nUbpt",
    "solo",
    "mixids",
    "parentNode",
    '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m50.22 34.18-11.84-2.56-2.56-11.86c-.19-.88-1.44-.88-1.63 0l-2.56 11.86-11.84 2.56c-.88.19-.88 1.44 0 1.63l11.84 2.56 2.56 11.86c.19.88 1.44.88 1.63 0l2.56-11.86 11.84-2.56c.88-.19.88-1.44 0-1.63z"/><path fill="#ffffff" d="m43.66 28.13c1.24 0 2.25-1.01 2.24-2.26s-1.01-2.25-2.26-2.24-2.25 1.01-2.24 2.26c0 1.24 1.01 2.25 2.26 2.24z"/><path fill="#ffffff" d="m50.41 22.15c1.24 0 2.25-1.01 2.24-2.26s-1.01-2.25-2.26-2.24-2.25 1.01-2.24 2.26c0 1.24 1.01 2.25 2.26 2.24z"/><path fill="#ffffff" d="m19.07 47.13c-1.24 0-2.25 1.01-2.24 2.26 0 1.24 1.01 2.25 2.26 2.24 1.24 0 2.25-1.01 2.24-2.26s-1.01-2.25-2.26-2.24z"/><path fill="#ffffff" d="m25.82 41.15c-1.24 0-2.25 1.01-2.24 2.26 0 1.24 1.01 2.25 2.26 2.24 1.24 0 2.25-1.01 2.24-2.26s-1.01-2.25-2.26-2.24z"/><path fill="#ffffff" d="m43.65 41.15c-1.24 0-2.25 1.01-2.24 2.26 0 1.24 1.01 2.25 2.26 2.24 1.24 0 2.25-1.01 2.24-2.26s-1.01-2.25-2.26-2.24z"/><path fill="#ffffff" d="m50.4 47.13c-1.24 0-2.25 1.01-2.24 2.26 0 1.24 1.01 2.25 2.26 2.24 1.24 0 2.25-1.01 2.24-2.26s-1.01-2.25-2.26-2.24z"/><path fill="#ffffff" d="m25.84 28.13c1.24 0 2.25-1.01 2.24-2.26s-1.01-2.25-2.26-2.24-2.25 1.01-2.24 2.26c0 1.24 1.01 2.25 2.26 2.24z"/><path fill="#ffffff" d="m19.09 22.15c1.24 0 2.25-1.01 2.24-2.26s-1.01-2.25-2.26-2.24-2.25 1.01-2.24 2.26c0 1.24 1.01 2.25 2.26 2.24z"/></svg>',
    ".formzone .formline input",
    "pop.notFoundText",
    "splice",
    "pop.shareErrorText",
    ".icn-box",
    ".img-row",
    "#box-loader-polo",
    "ETqrx",
    ":focus",
    "dateQuery",
    "#9448ff",
    "Cplmu",
    "remove",
    "colors",
    "#mixlist .tab-filter #bt-dedi .txt",
    "XHR",
    "currentTime",
    "random",
    "eGSRz",
    "faq",
    "ubQNM",
    "हिंदी",
    "each",
    "20_wow",
    "14_synth",
    "Zemetekile",
    "#41A032",
    "submitted_by",
    "#E6C832",
    "318710JrkMFy",
    "<div class='bt bt-round bt-big updatemodio'><div class='bck color-bck-blue1'><svg class='svg-box'><use xlink:href='#ic-reset'></use></svg></div><div class='hitzone'></div></div>",
    "toUpperCase",
    "getItem",
    "ELiLP",
    "Fvakv",
    "CFrjh",
    "disable with-icn spin",
    "clickBck",
    "connect",
    "CaCss",
    "top50",
    ".bt.fav",
    "custom error",
    "homescreen",
    "innerHTML",
    "mp3",
    "#bt-more-info",
    "#pop-info #pop-credit #copy",
    "$btL",
    "KOKld",
    "kAjdr",
    ".formline input",
    "tlaET",
    "yzbFj",
    "month",
    "git",
    "<div data-mod-v='",
    "crKDI",
    "YXJw",
    "GiYZG",
    "charAt",
    "pop.formTitle",
    "iJiFR",
    "#230A41",
    "lsAMz",
    "originalEvent",
    "UOJBs",
    "directshow show hide",
    "MWFsL",
    ";\n\t\t\t--col1 : ",
    "user[picto='",
    "oJvzN",
    '\n\t\t\t<div class="polo" data-polo-id="',
    "<div class='boxstat private'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-lock'></use></svg></div></div>",
    "IvkXh",
    "phIhY",
    "changedTouches",
    "Read bug",
    "OVVfA",
    "IoscL",
    "QgRmY",
    "Uqgwg",
    "ZWHGu",
    "#C32D2D",
    "</span><div class='icn-box'><svg class='svg-box'><use xlink:href='#ic-link'></use></svg></div></div>",
    "isTimerExpired",
    "sin",
    '</div>\n\t\t\t<div class=\'box-bt-store\'>\n\t\t\t\t<a href="https://apps.apple.com/app/incredibox/id1093131935" target="_blank" class="bt-store"><div class="bck appstore"></div></a>\n\t\t\t\t<a href="https://play.google.com/store/apps/details?id=com.sofarsogood.incredibox" target="_blank" class="bt-store"><div class="bck playstore"></div></a>\n\t\t\t\t<a href="https://www.amazon.fr/So-Far-Good-Incredibox/dp/B07BKZCDHT/" target="_blank" class="bt-store"><div class="bck amazonstore"></div></a>\n\t\t\t\t<a href="https://store.steampowered.com/app/1545450/Incredibox/" target="_blank" class="bt-store"><div class="bck steam"></div></a>\n\t\t\t\t<a href="https://apps.apple.com/app/id1437906083" target="_blank" class="bt-store"><div class="bck macappstore"></div></a>\n\t\t\t\t<a href="https://www.microsoft.com/fr-fr/p/incredibox/9pdjpp8scs9k?rtc=1&activetab=pivot:overviewtab" target="_blank" class="bt-store"><div class="bck windowsstore"></div></a>\n\t\t\t\t<a href="https://www.incredibox.com/schools" target="_blank" class="bt-store"><div class="bck schools"></div></a>\n\t\t\t</div>\n\t\t\t<div id="bt-more-info" class="bt bt-light with-icn"><div class="bck"><div class="icn"><svg class="svg-box"><use xlink:href="#ic-navr"></use></svg></div><div class="txt">',
    "size",
    "append",
    '; codecs="',
    ".formzone input",
    "-ld.mp4",
    "pop.shareErrorTitle",
    "dir",
    "UkVAL",
    "filter",
    "addClass",
    ".circle",
    "');",
    "tuto3",
    ".pagebox .tab-filter .bt.bt-search-in-list .svg-box use",
    "fgJPO",
    "Dance",
    "Español",
    "osName",
    "Xlbzm",
    "closest",
    "getXML",
    ".content .bt.uninstallmod",
    "webkitRequestAnimationFrame",
    "bonus-sunrise",
    "sprEyelid1Y",
    "KIHIg",
    "7_scratch",
    "aqZpc",
    ".formzone #input-name",
    "\n\t\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t\t<span class='date'>",
    "onmessage",
    "#mixlist .tab-filter #bt-month .txt",
    "melo4_clav",
    "xKZLN",
    ",height=",
    '\t\t\t<user type="',
    "reading app.json bug",
    "terminate",
    "\t\t\t<user type='",
    "</div>\n\t\t\t\t",
    "isMP3playable",
    "createElement",
    "gHXcJ",
    "saveMixesOffline",
    "lpHOY",
    "con",
    "pop.deleteBugText",
    "easeInOut",
    "luYwI",
    "Successfully installed",
    "poloGapY",
    "dispatchEvent",
    "RkbqR",
    "Mcoth",
    "neverClose",
    "Alive",
    "POST",
    "getCurrentTime",
    "/ic_launcher-ld",
    "disabled",
    "image/crew.jpg",
    "files exceed ",
    "2009",
    ".pagebox#box-modio .tab-filter .bt-back-to-list",
    "cntCode",
    "nUlyC",
    "English",
    "string",
    "action",
    "22_bonus_zemetekile",
    "(?:",
    "#box-bt-bonus",
    "image/png",
    "\n\t\t\t\t\t<br>Anime ",
    "slZxg",
    "kill",
    ".stat .liked .txt",
    ", 1)",
    "19_reach",
    "SyPUK",
    "getBoundingClientRect",
    "clickBtPlay",
    "#tab-modbox",
    "sole",
    "PBejW",
    "v5-b1-felicidade",
    "wQkJw",
    "drum3_snare",
    "ARXsh",
    "lFgYQ",
    "RudKH",
    "getUTCFullYear",
    "3_kanye",
    "yJSUo",
    "searchParams",
    "trad",
    "sprWidth",
    "' count='",
    "BPEdg",
    "facebook",
    "KJyMh",
    "Eagxr",
    "-ld",
    "privacy",
    "WwXmF",
    "appendChild",
    "17_choir",
    "btEUb",
    "backspace",
    "v8-b2-zemetekile",
    "translate",
    "13_pizzi",
    "#bt-clock",
    "sprEyesX",
    '" when="',
    ".bt.downloadmodio",
    "Wzpnb",
    "bottomSlide",
    "2|1|0|3|5|4",
    ".mp3",
    "pop.bonusFindNextTitle",
    "found",
    "checkState",
    "new-game",
    "getLastDjName",
    "absolute",
    "animateFadeIn animateFadeOut",
    "-popup-bonus-unlock",
    " - ",
    "enable",
    "css",
    "kmwyu",
    ".biglist form input[type=text]",
    " &#128521;</div>\n\t\t\t<div class='text'>",
    ".svg.q",
    "UVQYc",
    "VEDJB",
    "start_recording",
    "QXypg",
    "#mixlist #list-year .boxinfo",
    ")'></div>\n\t\t\t\t\t\t\t\t",
    "IZdtV",
    "nVaNw",
    "<div class='bt bt-round bt-big fav'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-rate'></use></svg></div><div class='hitzone'></div></div>",
    "(pointer: fine)",
    "cntLoop",
    "REZeS",
    "index.html?back=1",
    "input[type=text]",
    "</div><div class='hitzone'></div></div>",
    "tuto5",
    "nAFFC",
    "warn",
    "true:0",
    "merch",
    "process",
    "$nav",
    "hidden",
    "opened",
    "AJJUX",
    "filter-count",
    "EUWoi",
    "app.php",
    "<div class='bt bt-round bt-big downloadmodio hoverLocked'><div class='bck color-bck-blue1'><svg class='svg-box'><use xlink:href='#ic-mod-down'></use></svg></div><div class='ic-locked  mini'><svg class='svg-box'><use xlink:href='#ic-lock'></use></svg></div><div class='hitzone'></div></div>",
    "Kofitez",
    "11|0|5|2|9|10|3|7|4|8|1|6",
    "zDvQu",
    "16_el_cool_p",
    "6|2|1|4|0|5|3|7",
    "AhVFM",
    "Trident",
    "zcheG",
    "getHover",
    "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod",
    "17_djinga",
    "2016",
    "versions.v",
    "auDvd",
    "1_atlanta",
    "00:00",
    "-and-",
    ".box-popup#pop-menu-exit",
    "</mix>",
    "aQOXT",
    "iXGXE",
    "gGOWj",
    "device",
    " .box",
    "2_tuctom",
    "AudioContext",
    ".bt.share",
    "mode",
    "<div class='boxstat mymix'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-user'></use></svg></div></div>",
    "readUserFile",
    "vorbis",
    "#0CB6CB",
    "effect4_odoyouno",
    "#pop-merch #shop-album .bt",
    "kind",
    ".tab-filter",
    "#watch-info .date",
    "dohGt",
    "%{mix_total}",
    "#691E1E",
    "seconde",
    "#reading-marker",
    "cropH",
    "deleteUserFile",
    "enabled",
    "spritePolo",
    "10_uh",
    "JYqis",
    "#pop-switch .vicon:not(.open)",
    "pup1Y",
    "melo1_toun",
    "Root not found",
    "HVgtR",
    "display",
    "cordova",
    "upRON",
    "Version",
    "pjpML",
    "pointerlock",
    "video/",
    "\t\t</stage>\n",
    "HydhQ",
    "SCxZE",
    "#00102B",
    "drum4_lead",
    "big",
    "#tab-top50",
    "object",
    "show animateFadeOut",
    "bPfZb",
    "checkusedTouchStart",
    "Rczci",
    ".text .crewname",
    "yYOjS",
    "bqIuu",
    "xxvTw",
    "#game #box-top #box-bt #bt-tool",
    "GyNwJ",
    "Mod install",
    "predrop-busta",
    "push",
    "polo",
    "04_blue_gt",
    "nbLoop",
    "pOtyx",
    "credit",
    "imuaD",
    "rkeEV",
    "#D8A365",
    "4_koukaki",
    "qssQR",
    "v9-b1-flow",
    "converter mix",
    "pSnWn",
    '"><div class="bck"><div class="txt">',
    "toFocus",
    "delete_db",
    "shareViaEmail",
    "#pop-param #pop-setting #param-reset .label",
    "#28505A",
    "slideUp",
    "<div class='dj'>",
    "3|4|2|5|0|1",
    "picto",
    '\n\t\t\t<div class="bt-bonus" id="bt-bonus-',
    "videoEnded",
    "thanks",
    "created",
    "$slide",
    "margin",
    "zwazy",
    "$formSearch",
    "matches",
    "metakey",
    ".box-popup#pop-switch #icon",
    "VWyvO",
    "FKWjT",
    "easeOut",
    "latest",
    "v1-b3-santa",
    "fadeOutBck",
    "vrsex",
    "ReKHQ",
    "force video play",
    "safe-code",
    "RfYNE",
    "global-share",
    " istop50",
    "ph4/api.php?q=top",
    "(hover: hover)",
    "readAsDataURL",
    "#bt-exit-app",
    "AQGoP",
    "Microsoft Internet Explorer",
    ".boxinfo",
    "cvObu",
    "pop",
    "owSRD",
    "found bounce",
    "$container",
    "10_big_duke",
    "#bt-save-file",
    "onresize",
    "loop",
    "img/nocrew.png",
    "set",
    "iconTweenUp",
    "11_arpeg",
    "#pop-info #pop-follow .bt",
    ".box-tab .tab",
    "app_exclusivity",
    "gUStq",
    "audioCtx",
    "03_double_k",
    "Brazil",
    "pop.shareShareTop50",
    "lang",
    "chooseTweenUp",
    "title",
    "vsOQq",
    "day",
    "cropW",
    "audio/",
    "when",
    "onwriteend",
    '">\n\t\t\t\t<div class="ctrl">\n\t\t\t\t\t<div class="ctrlratio">\n\t\t\t\t\t\t<div class="ctrlflex">\n\t\t\t\t\t\t\t<div class="cbt icon-game-bt-mute"><svg class="svg-box"><use xlink:href="#ic-mute"></use></svg></div>\n\t\t\t\t\t\t\t<div class="cbt icon-game-bt-solo"><svg class="svg-box"><use xlink:href="#ic-solo"></use></svg></div>\n\t\t\t\t\t\t\t<div class="cbt icon-game-bt-delete"><svg class="svg-box"><use xlink:href="#ic-close"></use></svg></div>\n\t\t\t\t\t\t</div>\n\t\t\t\t\t</div>\n\t\t\t\t</div>\n\t\t\t</div>',
    "#home #box-title",
    "WCpLo",
    "top",
    "VLVSk",
    "sprPupY",
    "synced",
    "removeSpinner",
    "onRelease",
    "replacer",
    "What type of Mod files do you want to import?",
    ".video#video",
    "mixlist",
    "querySelector",
    "<b>Bonus</b>: ",
    "view ok",
    "More info",
    ".scale",
    "saveDialog",
    "FgBeP",
    "mfAzJ",
    "lRtYL",
    "pop.bonusFindNextText",
    "EGWCI",
    "electron",
    ".bt.modiocreator",
    "RMCLZ",
    "icon.",
    "pre",
    "enlever",
    " svg",
    "resize",
    "unlockme",
    "pointer",
    "HrfWH",
    "Worker",
    "height",
    "bt.minimizeWindow",
    "load_success",
    "sZNrn",
    "LiojN",
    "AQRuy",
    '<div class="preload-mod"><svg class="svg-box kf-breathe"><path d="M46.1797,18.3269c-0.0698-0.0468-0.1465-0.0776-0.2218-0.1116c-0.0135-0.008-15.3828-6.3786-15.3828-6.3786c-0.3671-0.1523-0.7803-0.1523-1.1474,0c0,0-15.3673,6.3694-15.38,6.377c-0.0762,0.0342-0.1541,0.0657-0.2251,0.1133c-0.4164,0.2784-0.6665,0.7462-0.6665,1.2472l-0.0024,20.852c0,0.607,0.3657,1.1537,0.9263,1.3857l15.3453,6.3516c0.1836,0.0762,0.3789,0.1142,0.5736,0.1142c0.1949,0,0.3902-0.038,0.5738-0.1142l15.3453-6.3516c0.5604-0.2319,0.9263-0.7787,0.9263-1.3857l0.0019-20.852C46.8463,19.073,46.5962,18.6053,46.1797,18.3269z M30.0013,24.3021l-11.4233-4.728l11.4235-4.7281l11.423,4.7281L30.0013,24.3021z"/><path id="cog" d="M33.4068,41.4008c1.1468-0.6622,2.5255-0.5503,3.5392,0.1689c0.7825-0.8945,1.3934-1.9393,1.7857-3.0882c-1.1309-0.5178-1.9181-1.6565-1.9181-2.9816s0.7871-2.4638,1.9181-2.9816c-0.3923-1.1489-1.0033-2.1937-1.7857-3.0882c-1.0136,0.7192-2.3923,0.8311-3.5392,0.1689c-1.1489-0.6634-1.7417-1.9167-1.6228-3.1564c-0.5775-0.1131-1.1733-0.176-1.784-0.176s-1.2065,0.0628-1.784,0.176c0.1189,1.2397-0.4739,2.493-1.6228,3.1564c-1.1468,0.6622-2.5255,0.5503-3.5392-0.1689c-0.7825,0.8945-1.3934,1.9393-1.7857,3.0882c1.1309,0.5178,1.9181,1.6565,1.9181,2.9816s-0.7871,2.4638-1.9181,2.9816c0.3923,1.1489,1.0033,2.1937,1.7857,3.0882c1.0136-0.7192,2.3923-0.8311,3.5392-0.1689c1.1489,0.6634,1.7417,1.9167,1.6228,3.1564c0.5775,0.1131,1.1733,0.176,1.784,0.176s1.2065-0.0628,1.784-0.176C31.6651,43.3175,32.2579,42.0642,33.4068,41.4008z M26.7194,35.5c0-1.8118,1.4688-3.2806,3.2806-3.2806s3.2806,1.4688,3.2806,3.2806S31.8118,38.7806,30,38.7806S26.7194,37.3118,26.7194,35.5z"/></svg></div>',
    "' mute='",
    "wADqZ",
    "?skipintro=1",
    "dedicatedTo",
    "Jeevan",
    "<div id='pointe-box'><div id='pointe'></div></div>",
    "format",
    "\t\t</action>\n",
    "https://www.facebook.com/sharer/sharer.php?u=",
    "action-back",
    "/mod-asset/",
    "mousemove",
    "getLastMix",
    ".pt-box",
    "userAgent",
    '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m34.92 13.89-20.84 35.33h41.83zm.08 23.88c-2.33 0-4.22-1.89-4.22-4.22s1.89-4.22 4.22-4.22 4.22 1.89 4.22 4.22-1.89 4.22-4.22 4.22z"/></svg>',
    "resolveLocalFileSystemURL",
    "appEvent",
    "AIfid",
    "5_kaliak",
    "liked",
    "SvlVK",
    "ghopu",
    "nWrdU",
    ".bt.playmodbox",
    "onEnter",
    "postMessage",
    "baseLatency",
    "replayIsReady",
    ".stat .liked",
    "0|4|2|1|3",
    "Timeout lors du test vidéo",
    "mixid",
    "stroke",
    "pop.generalErrorText",
    "#01141A",
    "onCloseTab",
    "gMRnC",
    "&nbsp;",
    "list",
    "FJyub",
    "listUserFiles",
    "spzPM",
    "uKgNf",
    "round",
    "drawHeadW",
    "exitApp",
    "cVIUn",
    "desactiverClick",
    "Mac",
    "PYbAv",
    "search",
    "AEZzV",
    "$content",
    "audio/ogg",
    "UXwXq",
    "<div class='boxstat myfav'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-rate'></use></svg></div></div>",
    "</div></div><div class='hitzone'></div></div>\n\t\t\t</div>\n\t\t\t",
    "asset-v8/",
    "team",
    "OnqpI",
    "vzKSL",
    "-en@2x.png",
    "#pop-setting .text.mini",
    "MzCBa",
    "djQUb",
    ".input-loader",
    "pop.convertMixText",
    "</div>\n\t\t\t\t<div class='content'><div class='box-bt'>",
    "v7-b2-sapna",
    "pointerdown",
    "<div class='bt bt-haut mixlist color'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-mixlist'></use></svg></div><div class='txt'>",
    "smKKi",
    "13_doo_doo",
    "OtEUY",
    ")'></div>",
    "</span>\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t</div>\n\t\t\t\t\t\t<div class='box-action'>\n\t\t\t\t\t\t\t",
    "inputZipLocalMod",
    "15092009",
    "xphQr",
    "mixtitle",
    "$scrollbox",
    "col2",
    "v4-b2-follow",
    "featureLocked",
    "' />\n",
    "JVrum",
    '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m33.91 13.73-22.42 33.54h34.69z"/><path fill="#ffffff" d="m40.85 19.38 10.14 27.89h7.52z"/></svg>',
    "hZFYo",
    "#page-splash #sp-baseline",
    "focus",
    "stopSource",
    ".pagebox#box-search .bt.search",
    "xlink:href",
    "innerWidth",
    "XGbHg",
    "HEAD",
    "rollout",
    "Flow",
    "WuNUz",
    "bckclose",
    "Français",
    "19_scooter",
    "tabSVG",
    "' playing='true' cntBoucle='",
    "#pop-language .box-lang",
    "source",
    ".gif",
    "uuid-",
    "prepend",
    "zh-tw",
    ".formzone .formline:visible input",
    "BEUob",
    "voix3_over",
    "NcekA",
    "ARZHS",
    ".webm",
    "getAssetId",
    "Unzipping",
    "RKiRx",
    "zeSDr",
    "getContext",
    "steam",
    "blob",
    "4_tuctuc",
    "#page-splash #sp-choose",
    "inprogress found bounce",
    "hidden=yes,location=no",
    "createReader",
    "--url-img-bt-stores : url(",
    "</div>",
    "beginPath",
    "table",
    ".box-popup#pop-param",
    "#lock-all",
    "arrayFrame",
    ".bt.watch",
    "</div></div>",
    "Writing files",
    "OgyAR",
    "NONE",
    "mp4",
    "KxaDE",
    "HXSNL",
    "sdRBH",
    "ZClkV",
    "BciMu",
    "setPreferredEdges",
    "#304D47",
    "form[name=form-search-mix]",
    "HZxAV",
    "gpBCX",
    "Zbthw",
    "oYIlm",
    "tzyHG",
    "it-",
    "qwvpM",
    "asset-v1/",
    "MkGcd",
    "dataset",
    "marge",
    "split",
    "<br>From : ",
    "ph4/api.php?q=modio&",
    "startDrag",
    "metadata",
    "mute",
    "--sal",
    "OGG not supported",
    "<b>Animation</b>: ",
    "pjHVo",
    "PpSQX",
    "VWeHt",
    "pop-",
    "incredibox-v",
    "voice4_filback",
    "getSolo",
    "AOOJX",
    "txt.sp-experience",
    "vEeOG",
    "pointerId",
    "slideUp slideDown",
    "isprivate",
    "indexOf",
    "#pop-info #pop-credit #team-faces .face:eq(0) .text",
    "2018",
    "TfYpk",
    "pointercancel",
    "<div class='box-flag'><div class='fflag fflag-",
    '"><div class="bck"></div><div class="hitzone"></div></div>',
    "refresh",
    "#pop-info #pop-follow #bt-feedback .txt",
    ".content .bt.gomodlist",
    "tumblr",
    "qCJBS",
    "HZQEH",
    "#mixlist #latestbox .boxinfo",
    "GET",
    ".bt.retry",
    "#tab-search",
    "image/",
    "webkitAudioContext",
    "rien",
    "Tiếng Việt",
    "slide",
    "Extracting APK",
    "insomnia",
    "saveFile",
    "QJOXw",
    "#F42828",
    "getPupPos",
    "drawPoloY",
    "mix-",
    "VqQKb",
    "offline",
    "getUTCHours",
    "#home .bt",
    "fail",
    "incredibox.com/mix/",
    "onBoxOpenStart",
    "FjDPe",
    "YIoOt",
    "--sab",
    "hflJm",
    ".box-action",
    "gLzvQ",
    "vendor",
    ".pop .box-bt .bt:first",
    "bounce",
    "ZDhOi",
    "left",
    "links",
    "pop.noCoShareText",
    "</div>\n\t\t\t<div class='text'>",
    "music",
    "\n\t\t\t</div>\n\t\t\t",
    "vnlqD",
    "Featured",
    ".png);",
    'video/mp4; codecs="avc1.4D401F"',
    "sslzf",
    "2|0|3|4|1",
    "#box-bottom",
    ".ic-info",
    "body",
    ".apk",
    "state",
    "col3",
    "js/libs/convert-worker.js",
    ".txt",
    "xmlCloseLoop",
    "#FFFFFF",
    "apparel",
    "save-mix",
    "#f06400",
    "MgJzJ",
    "kGJJe",
    "pop.shareTextBeCool",
    "Unknown",
    "cropHeadH",
    "getEnabled",
    "eWVdD",
    "hover",
    "launchBonus",
    "switchMute",
    "gain",
    "getUTCMinutes",
    "app.html?v=",
    "bt.cancel",
    "Lill Child",
    "VKBopen",
    "boucleA",
    "deleteTimerCall",
    "NsVwE",
    "iVkWI",
    "'>\n\t\t\t\t\t\t<div class='mixbanner box-info'>\n\t\t\t\t\t\t\t<div class='rating'>\n\t\t\t\t\t\t\t\t<div class='bkg-icon' style='background-image:url(",
    ".pop.active",
    "console",
    ";\n\t\t\t--col0 : ",
    "game",
    "data-mod-v",
    "hi-IN",
    "image/crew.png",
    "explainError",
    "vMPzc",
    "snd",
    "afs",
    "bhLsN",
    "PNyUY",
    "zh-hans",
    "removeEventListener",
    "experienceTweenUp",
    "safemode",
    "JwUpP",
    ".box",
    "</pre>",
    "fromapk",
    "removeClass",
    ".bt.color-facebook",
    "date",
    "AzRAo",
    "1251216kmjjXl",
    "XBedX",
    ";\n\t\t\t--col4 : ",
    "parse",
    ".boxtop",
    "invitation",
    "pt-BR",
    "jmwMN",
    "$popup",
    "eOpmV",
    "decode",
    "8_sonar",
    "already liked",
    "notFoundAnymore",
    "2_snare",
    "20_believe",
    "PjbXI",
    "CxQmD",
    "VZRMa",
    "metro",
    "KdCfG",
    "maxPupMove",
    "slice",
    "DNAoq",
    "\n\t\t\t\t\t<br>App.system : ",
    "uZhnQ",
    "<div class='mixbanner box-info",
    "sprAnimH",
    "mBvNq",
    "eiuoH",
    "\n\t\t\t\t</div>\t\n\t\t\t</div>",
    ".pictoline.bot",
    "#home-bt-modcredit",
    "FMXyJ",
    "image/svg+xml",
    "getMute",
    "qZTti",
    "kqWJS",
    "LDgZj",
    "EdgpR",
    "sjFcD",
    "too-short",
    "AFrKM",
    "enjoyVersion",
    "#ic-mixlist",
    "localhost",
    "iOS",
    "#1B312F",
    "value",
    "setItem",
    "xXCSC",
    " rating",
    ".box-popup#pop-switch .vicon",
    "UqYqH",
    "txt",
    "invalid app.json",
    "Busta",
    "WjJfJ",
    "getFavlist",
    "\n\t\t\t\t<div class='box-bt'>\n\t\t\t\t\t<div class='bt'><div class='bck'><div class='txt'>Stop</div></div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt'><div class='bck'><div class='txt'>Continue</div></div><div class='hitzone'></div>\n\t\t\t\t</div>",
    "propertyName",
    "MNbWW",
    "$boxinfo",
    "sanitize",
    "metavalue",
    "webm",
    "ontouchstart",
    "10_epifle",
    "ZlaSG",
    "baseH",
    ".mp4",
    ":root {",
    "FaPzv",
    "black",
    ".bt.link",
    "addListener",
    "stopHidingYourself",
    "-popup-bonus-next",
    "#home-bt-fs",
    "line",
    "copy",
    "index",
    "#pop-info #pop-follow #bt-privacy .txt",
    "IMBLR",
    "videoPlaying",
    "%{modname}",
    "The dialog has been cancelled",
    "dedi",
    ".bar",
    "vTsrf",
    "MLFNl",
    "protocol",
    "myfav",
    "true",
    "newnblike",
    "ylaGe",
    "baseW",
    "3|1|2|0|4",
    "join",
    "speed",
    "playPredrop",
    "isOpen",
    ".pagebox .tab-filter .bt",
    ".bt:not(.icon)",
    "#tab-mixlist",
    "zyNOp",
    "5|0|3|2|4|1",
    "--url-bt-bonus",
    "FigRI",
    "zh-hk",
    "getUTCDate",
    "tagName",
    "jwikT",
    "createRecordBlock",
    "parseXML",
    "Dystopia",
    "<div class='bt bt-round bt-big playmodbox'><div class='bck color-bck-green1'><svg class='svg-box'><use xlink:href='#ic-play'></use></svg></div><div class='hitzone'></div></div>",
    "INCREDIBOX <span>V",
    "href",
    "img",
    "File plugin missing",
    "drum3_touti",
    "_b.mp3",
    "downloads_total",
    "then",
    "TJtwR",
    ".formline.ic-private .bt-onofftext",
    ".ogg",
    "$dedi",
    "name_id",
    "#002832",
    "img/",
    "ZrJlm",
    "application/json",
    "#328cd2",
    "endsWith",
    "onLine",
    "SOxCu",
    "message",
    "lcepc",
    "\n\t\t\t<div class='title'>",
    "cropHeadW",
    "Mac OS",
    "vNbQz",
    "jXoZD",
    "sCWYL",
    "mini",
    "#bt-random",
    "2023",
    "8_trill",
    "send",
    "txt.latestMixInfo",
    "YKfpc",
    "fzAvg",
    '" count="',
    "smooth",
    "Lvagc",
    "used",
    "v6-b2-busta",
    "#pop-param #pop-setting #param-reset .bt .txt",
    ".container",
    "cdvinyl",
    "gLbeA",
    "removeAttribute",
    ".bt.delete",
    "ktELO",
    "#ic-eye",
    "#ic-random",
    "EoWbS",
    "locked",
    "clearRect",
    '">\n\t\t\t\t<div class="box-loader">\n\t\t\t\t\t<div class="zone"><div class="loader"><div class="bar"></div></div></div>\n\t\t\t\t</div>\n\t\t\t\t<div class="circle"></div>\n\t\t\t\t<div class="quarter">\n\t\t\t\t\t<div class="svg q0"><svg x="0px" y="0px" width="86px" height="86px" viewBox="0 0 86 86"><path d="M83.88,29.72A42.83,42.83,0,1,0,86,43,43,43,0,0,0,83.88,29.72ZM43,58.64A15.69,15.69,0,0,1,27.36,43,15.64,15.64,0,1,1,52.18,55.64,15.52,15.52,0,0,1,43,58.64Z"/></svg></div>\n\t\t\t\t\t<div class="svg q1"><svg x="0px" y="0px" width="86px" height="86px" viewBox="0 0 86 86"><path d="M57.87,38.17l26-8.45A43,43,0,0,0,43,0V27.36A15.65,15.65,0,0,1,57.87,38.17Z"/></svg></div>\n\t\t\t\t\t<div class="svg q2"><svg x="0px" y="0px" width="86px" height="86px" viewBox="0 0 86 86"><path d="M83.88,29.72l-26,8.45a15.58,15.58,0,0,1-5.69,17.47L68.25,77.75a42.83,42.83,0,0,0,15.63-48Z"/></svg></div>\n\t\t\t\t\t<div class="svg q3"><svg x="0px" y="0px" width="86px" height="86px" viewBox="0 0 86 86"><path d="M52.18,55.64a15.55,15.55,0,0,1-18.36,0L17.75,77.75a42.77,42.77,0,0,0,50.5,0Z"/></svg></div>\n\t\t\t\t\t<div class="svg q4"><svg x="0px" y="0px" width="86px" height="86px" viewBox="0 0 86 86"><path d="M27.36,43a15.71,15.71,0,0,1,.77-4.83l-26-8.45a42.88,42.88,0,0,0,15.64,48L33.82,55.64A15.61,15.61,0,0,1,27.36,43Z"/></svg></div>\n\t\t\t\t\t<div class="svg q5"><svg x="0px" y="0px" width="86px" height="86px" viewBox="0 0 86 86"><path d="M43,27.36V0A43,43,0,0,0,2.11,29.72l26,8.45A15.65,15.65,0,0,1,43,27.36Z"/></svg></div>\n\t\t\t\t</div>\n\t\t\t\t<canvas id="canvas-bt-bonus-',
    "zCSSf",
    "109184uVwzgz",
    "currentTarget",
    "uAdnr",
    "events",
    "off",
    "saveImage",
    "melo5_ah",
    ".bt.mixlist",
    "isFinished",
    "zh-cn",
    "ZIP file",
    "15_sifle",
    "none",
    "2RhNyGG",
    "#mixlist .tab-filter #bt-week .txt",
    "init versions",
    "3|5|2|0|1|4",
    "drag",
    "restoreMixFromDB",
    "sampleRate",
    "ukbsw",
    "4|2|5|1|0|3",
    "slug",
    "stopPredrop",
    "setMoment",
    "pageY",
    "This feature is only available in the Incredibox App.<br>Choose your store below and access the full experience!",
    "playing",
    "pop.noNetworkTitle",
    "12|0|4|1|9|3|6|10|5|11|8|2|7",
    "standalone",
    "touchmove",
    "xlink",
    "showBox",
    "MSIE",
    "dvcAS",
    "entries",
    "VuWYj",
    "reverse",
    ".boxline .line.focused",
    "cvjFY",
    "click",
    "fixed",
    "identifier",
    ": url('data:image/svg+xml,",
    "LJwRA",
    "FZUjg",
    "clear",
    "bonus-choir",
    "#fade-all .preload-mod",
    "Qjvmp",
    "#pop-param #pop-setting .bt-onoff, #pop-param #pop-setting .bt",
    "ZTGxa",
    "hitTest",
    "record-complete",
    "headWidth",
    "bonusarray",
    "AaSOm",
    "Root folder not found",
    "#fade-video",
    "OOwru",
    "scrollTo",
    "find-previous-bonus",
    "mobile",
    "includes",
    "location",
    "col1",
    "data-name",
    "MYfdz",
    "isDirectory",
    "result",
    "ert",
    "getOnlineMixIds",
    "sndB",
    "mail",
    "$boxline",
    "VcGTK",
    "pop.rateTitle",
    "yKdsI",
    "ARwIq",
    "QfNin",
    "tadmF",
    "appName",
    "22_bonus_urfo",
    ",left=",
    "email",
    "bt.enterModeHD",
    " selected",
    "bSwsv",
    "xmlOpenLoop",
    "' playing='",
    "FpCfc",
    "#ff6419",
    "6_bass",
    " [ ",
    '">\n\t\t\t\t<div class="loader">\n\t\t\t\t\t<div class="bar"></div>\n\t\t\t\t</div>\n\t\t\t</div>',
    ".poplist form input[type=text]",
    "JCrdX",
    "Incredibox needs to run from<br>your Steam library.<br>Thanks for your support!",
    "dAsAS",
    "BXutY",
    "onMove",
    "#pop-param #bloc-tuto5 .txt span",
    "Google Chrome",
    ".scrollbox",
    "xEWmO",
    "1.0.0",
    "snowing",
    "predrop-santa",
    "JwzmX",
    "audio/mp3",
    "FImdd",
    "directshow show",
    "Nzegr",
    "CYcMJ",
    "txt.lockedContent",
    "#pop-setting #param-hdef .bt-onoff",
    "bckFlash2",
    "lang-",
    "param-hdef-was-true",
    "</b> in app.json",
    "epzyP",
    "</div>\n\t\t\t\t\t<div class='text'>",
    "HHLZu",
    ".mixbanner",
    "killTweensOf",
    "#pop-info .tab#tab-follow .txt",
    "easeIn",
    "pop.recOkTitle",
    "GkETl",
    "bt.private",
    "file",
    "load modio ",
    "Why this world",
    "othMs",
    "yMaol",
    "</div><div class='bck'><svg class='svg-box'><use xlink:href='#ic-download'></use></svg></div></div>",
    ".bt.modioseries",
    "LVgcf",
    "setAttribute",
    "fade",
    "response",
    "icntype",
    "Successfully updated",
    "hkdms",
    "09_arashi",
    "MaMrE",
    "#mixlist .poplist #list-search .spinner-box",
    "onComplete",
    "ieQNL",
    "SGsdG",
    ".formzone .bt-onofftext",
    "#FAB405",
    "9_ting",
    "toString",
    "bckFlash",
    "gMNWV",
    "</div>\n\t\t\t<div class='box-bt'>\n\t\t\t\t<div class='bt bt-light'><div class='bck'><div class='txt'>",
    "Microsoft Edge",
    "#422101",
    "clearCache",
    "language",
    "-ld.",
    "The Choir",
    "PQmZA",
    "rotate",
    ",top=",
    "drum2_snare",
    "buttons",
    '"></div>',
    "document",
    "VseLM",
    "sISxL",
    "record",
    "How to mod",
    "showQuarter",
    "rBflK",
    "\n\t\t\t\t\t<br>WV : ",
    '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m58.32 46.84c-1.36-1.94-3.77-4.93-8.05-8.46-4.58-3.78-8.07-5.17-8.07-5.17s2.01-3.72 2.76-5.12c.76-1.4 1.93-3.95 1.42-4.46s-3.05.66-4.46 1.42c-1.4.75-5.12 2.76-5.12 2.76s-1.39-3.49-5.17-8.07c-3.53-4.28-6.52-6.69-8.47-8.05-1.01-.71-1.63 1.03-2.12 3.95-.95 5.65-1.51 12.75 4.61 22.96 0 0-6.55 4.59-8.19 5.64-1 .64-.81 1.43-.44 1.85.38.43 3.03 3.18 3.39 3.52.33.37 3.09 3.02 3.52 3.39.42.37 1.21.56 1.85-.44 1.05-1.65 5.64-8.19 5.64-8.19 10.21 6.11 17.31 5.56 22.96 4.61 2.91-.49 4.65-1.11 3.95-2.12z"/></svg>',
    "connection",
    "one",
    "#bt-switch",
    "djmixes",
    "\n\t\t\t<div class='left'>\n            <div class='img-box'></div>\n         </div>\n         <div class='right'>\n            <div class='title'>",
    "http",
    "write files",
    "webkitAnimationEnd",
    "fav-",
    "[%]",
    "2012",
    "imgData",
    "pop.bonusFindPreviousTitle",
    "getMixlist",
    "melo3_siffle",
    "CzSKI",
    "image/icon.png",
    "popup-param",
    "filter-installed",
    "#mixlist .scroll:not(#list-mymix) .infoListmix",
    "tags",
    ".bck",
    "tab-",
    "compo",
    "SYfAm",
    "txt.baseline",
    "index.",
    "lnPto",
    "drum1_ballet",
    "pow",
    "tab-setting",
    "</b> must be ",
    "drag-and-drop",
    "getPropertyValue",
    "listMonth",
    "createObjectURL",
    '\t<loop boucleA="',
    "18_houhou",
    ".content .progress-box",
    "&#129321",
    "modlist",
    '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m53.68 36.92s2.05-9.42.3-13.65c-1.75-4.22-7.57-8.83-7.57-8.83l-6.18 2.17 2.61 4.69-26.77 4.68c-.42.07-.7.47-.63.9l.45 2.55c.07.42.47.7.89.63l15.9-2.67-10.73 24.33c-.39.88.01 1.92.89 2.31s1.92-.01 2.31-.9l9.81-22.26 9.91 22.47c.39.88 1.42 1.29 2.31.9.88-.39 1.28-1.42.89-2.31l-11.14-25.26 8.51-1.43 8.24 11.67z"/></svg>',
    "txt.time.tMin.one",
    "muted",
    ".pagebox#box-modio .tab-filter #bt-filter-count",
    "reset",
    "TKshV",
    "ISTfK",
    "ecmjr",
    "UUKAQ",
    "Windows phone",
    "scale(",
    "TlLek",
    "lightup",
    "encode",
    "find",
    "(?)",
    "localStorage",
    "predrop-vr",
    "rVLBY",
    "#box-search #input-search",
    ".bck-box",
    ".js",
    "tiktok",
    "textarea",
    "NT 4.0",
    "'></div></div>",
    "nZihH",
    ".bt.download",
    "zYzjq",
    "uGjyP",
    "#ic-info",
    "#201200",
    "drawImage",
    "2_creuki",
    "binary_url",
    "qzDdY",
    "color",
    "popup-switch",
    "getElementsByTagName",
    "#2D7D28",
    "bt.no",
    "Facebook",
    "HzTSH",
    "gteDi",
    "%{date_time}",
    "log",
    "RMQIM",
    "https://twitter.com/intent/tweet?text=",
    "pop.stillHere",
    "nioSO",
    "resumeAll",
    "cnv-stage",
    "Indonesia",
    "bt.exitModeHD",
    "stopDrag",
    "$like",
    "#home #box-title .txt",
    "audioCtx.currentTime is stuck",
    "txt.result.other",
    "227235DKVWSc",
    "#ic-lock",
    "crewname",
    "#pop-param #bloc-tuto3 .txt span",
    "18_djinta",
    "#page-splash #sp-experience",
    "<svg class='svg-box col-version'><use xlink:href='#ic-loader'></use></svg>",
    "keyname",
    "DyvKc",
    "txt.dedicatedTo",
    "youtube",
    "NpMFc",
    "mvAjW",
    "children",
    "#mixlist #list-month .boxinfo",
    '</div></div><div class="hitzone"></div></div>',
    "LYBFp",
    "close",
    "fadeIn cssdelay",
    "Sunrise",
    "xUVXG",
    "hIlcp",
    "GljsJ",
    "storeRateURL",
    "https://",
    "rate",
    "IUMkF",
    "translate3d(0px, 0px, 0px)",
    "createGain",
    "setValueAtTime",
    "Allan<br><span>",
    '" bonus="',
    "HIcKK",
    "HCbGm",
    "success",
    "mZuyJ",
    '">\n',
    "getUTCSeconds",
    ".icon-game-bt-mute",
    "HrJYX",
    "txt.codeEnter",
    "$box",
    "txt.quitAppConfirm",
    "mod-asset/app.js",
    "9999",
    "totalframe",
    "active",
    "pointerAxis",
    "uuids",
    ".boxline .line",
    "xxAQu",
    "ciNhk",
    "ZIP fetch",
    "srhIp",
    "abs",
    "Windows",
    "Aucun AudioContxt n'a été déclaré",
    "txt.time.tDay.one",
    "prepare",
    ".bt.replay",
    "txt.replayTitle",
    "isFile",
    "#pop-dialog .bt",
    "#E5A90E",
    "$date",
    "<div class='boxstat viewed'><div class='txt'>",
    "MmENo",
    "headHeight",
    "KRlcL",
    "#bt-getapp",
    "predrop_sapna",
    "OjTPM",
    "17_memphis",
    "tfSFO",
    "asset-v4/",
    "series",
    "2|0|3|5|1|4",
    "sdMyM",
    "modders",
    "getMoment",
    "eazVl",
    "iuyPo",
    "date_updated",
    "RAF",
    "HiELP",
    "EtRZz",
    "name",
    "dropForced",
    "bonus-child",
    "unlock",
    "image/gif",
    "gcvAO",
    "<br><br><br><i>",
    "big column mini info action action-back no-action",
    "appBrowserDemo",
    "missing webm format or low definition mp4",
    "SKfDC",
    "#50B4E6",
    "EYLte",
    "form",
    "venat",
    "\t\t<stage>\n",
    "listDay",
    "version",
    "lFyIN",
    "#E63C14",
    "modbox",
    ".bt-onofftext",
    ":visible",
    "hcKcf",
    "onCloseComplete",
    "popup-modlist-prez",
    "getUTCMonth",
    "Write file",
    "FyhNA",
    "txt.time.tMin.other",
    "bABYt",
    "baselineTweenUp",
    "txt.time.tHou.one",
    "#ic-burger",
    "ANOdw",
    "umPAb",
    "teDAh",
    "gNchS",
    '" mute="',
    "remonte",
    "gwVKH",
    "hideBox",
    "sync",
    "#bt-save",
    "\\s*;?)",
    "v5-b3-musica",
    "render",
    "onBoxCloseStart",
    "getHide",
    "aIUtD",
    "LFHUS",
    "kLoPk",
    "pmrxG",
    "clickRight",
    "user",
    "setVolume",
    "dwGwl",
    "UfWTi",
    "7xVnCKg",
    "'/>\n",
    "pop.paramSafeInfoText",
    "#bt-valid-code",
    "lfblh",
    "replayTime",
    "opera",
    "lXXBr",
    "KcqYw",
    "match",
    "IPHdj",
    "bt.retry",
    "Iaaej",
    "wcgFz",
    "#box-polo",
    "jxMXL",
    "KsqGc",
    "#watch-info .title",
    "store",
    "%{minimum_time}",
    ".box-popup#pop-popup",
    "scyhY",
    "eaRTg",
    "lGZyg",
    "#pop-param #bloc-tuto4 .txt span",
    "16_bass",
    "WWHvu",
    ".formline input[type=text]",
    "#pop-param .tab#tab-language .txt",
    "bonus_predrop",
    "gamePicto",
    '" playing="',
    "draw",
    "https:",
    "<div data-key='mix-",
    "min",
    "TZVOc",
    "2_deux",
    "npewJ",
    "rmiUP",
    "8.1",
    "#lock-pause",
    "gxhNF",
    "toFixed",
    ";\n\t\t\t--col5 : ",
    "getCode",
    "headers",
    "anonymous",
    "matchMedia",
    "txt.time.tSec.other",
    "<div class='bt bt-round bt-big download hoverLocked'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-download'></use></svg></div><div class='ic-locked'><svg class='svg-box'><use xlink:href='#ic-lock'></use></svg></div><div class='hitzone'></div></div>",
    "$btcStop",
    "#fade-all",
    "pictoNum",
    "ZFRHJ",
    "UybtP",
    "setLoop",
    "23_bonus_cumulor",
    "tuto2",
    "bmIec",
    "15_tung",
    "ydWrO",
    "icon",
    ".line",
    "px, 0px)",
    "GitrE",
    "#game #box-bottom #bt-save",
    ".bt.valid",
    "CriOS",
    "cleanContent",
    "totalNbMix",
    "manageMixAtLaunch",
    " | ",
    ".video",
    "AsAiA",
    "dpuzR",
    "cGHWP",
    "backgroundImage",
    "#pop-follow .bt.color-spotify",
    "ofJns",
    "txt.time.tHou.other",
    "繁體中文",
    "jMYzz",
    "keyCode",
    "killall",
    " / ",
    "getChannelData",
    "#cnt-record",
    "9MJmAgR",
    ".svg",
    "#6EB950",
    "ไทย",
    "addSpinner",
    "div",
    "#pop-info #pop-credit #team-faces .face:eq(2) .text",
    "OMaCS",
    "delete_db_error",
    "#pop-param #pop-setting #param-recover .bt .txt",
    "loadAsync",
    "lastIndex",
    "decodingInfo",
    "win",
    "row",
    ".box-action .bt",
    "ATSLS",
    "#fa340f",
    "/asset-v1/",
    "#e11419",
    "sprEyesW",
    "mouse",
    "4_shpok",
    "#picto",
    "yglOu",
    "audioCtx or audioCtx.currentTime is null",
    "canvas",
    "#incredibox",
    "IuKAh",
    "<div class='bt bt-round bt-big delete'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-trash'></use></svg></div><div class='hitzone'></div></div>",
    '<div class="bt bt-soft" id="bt-lang-',
    "v3-b1-child",
    "www.",
    "onLooping",
    "AXeuS",
    "shCjn",
    "seek",
    "VfRzO",
    "modeDark",
    "1711104DiLnId",
    "calc(100% + ",
    "objCustom",
    "15_yah",
    "VePFz",
    "XKcYJ",
    "pop.shareSubject",
    "CSS3",
    "#box-picto .pictoline.bot",
    "NNMur",
    "uYAmc",
    "$title",
    "files",
    "fill",
    "animationend",
    "innerHeight",
    "#0F1918",
    "#mixlist .tab#tab-search .txt",
    "bt.link",
    "preventDefault",
    "rekTp",
    "right",
    "\n\t\t\t\t\t",
    "PAmEL",
    " Series",
    "read localmods",
    "FPveK",
    "classList",
    "Türkçe",
    "resetBonus",
    "getMinutes",
    "fillStyle",
    "removeAttr",
    "05_mj_182",
    "SgDdU",
    "stopPropagation",
    "dpaKj",
    "Do you want to uninstall this Mod?",
    "https://www.",
    "createBufferSource",
    "resume",
    "titleTweenUp",
    "File writer",
    "--url-img-team : url(data:image/jpeg;base64,",
    "exportMP3",
    "targetTouches",
    "kCFab",
    "#pop-info #pop-credit #team-faces .face:eq(1) .text",
    "desactive",
    "UOdjk",
    "ZxfLw",
    "bonus-busta",
    "UaeSV",
    "screen",
    "CuxoT",
    "Português",
    ".bt.updatemodio",
    "xIUnp",
    "bt.replay",
    "PmBoY",
    "5_tom",
    "<b>Design</b>: ",
    "v8-b3-cumulor",
    "read",
    "ZfRef",
    "JZEnI",
    "#game #box-top #box-bt",
    "bindLines",
    "WfOlf",
    "</div><div class='hitzone'></div></div>\n\t\t\t\t</div>\n\t\t\t</div>",
    "POcNz",
    "online",
    ".poplist",
    "EbOKg",
    "txt.modlistInfo2",
    "str",
    "pup1X",
    "stringify",
    "effet4_daft2",
    "recoverAllMix",
    "input[name=input-search-mod]",
    "touchLong",
    "imUfZ",
    "\n\t\t\t\t\t<div class='title'>",
    "qosjB",
    "5_break",
    "keyboardHeight",
    "Slnio",
    "NltjX",
    "setTimerCall",
    ".content",
    "10_kougou",
    "Little Miss",
    "pop.noCoServerTitle",
    "#page-splash #sp-select .vicon",
    "#pop-popup .pop",
    "navigator",
    "unmutePolo",
    "image/game-bck.gif",
    "zrQwH",
    "12_tromp",
    "v2-b2-miss",
    "WkuvO",
    '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m16 32.5 19 23 19-23z"/><path fill="#ffffff" d="m28.25 18 6.75 10 6.75-10z"/><path fill="#ffffff" d="m54 28-6.75-10-6.75 10z"/><path fill="#ffffff" d="m29.5 28-6.75-10-6.75 10z"/></svg>',
    "</span></div>\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t<div class='data'>\n\t\t\t\t\t\t\t\t<div class='stat'>\n\t\t\t\t\t\t\t\t\t<div class='boxstat modinstalled'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-mod-ok'></use></svg></div></div>\n\t\t\t\t\t\t\t\t\t<div class='boxstat featured'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-trophy'></use></svg></div></div>\n\t\t\t\t\t\t\t\t\t<div class='boxstat series'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-mod-serie'></use></svg></div></div>\n\t\t\t\t\t\t\t\t\t<div class='boxstat usermod'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-user'></use></svg></div></div>\n\t\t\t\t\t\t\t\t\t",
    "bonus-vr",
    "stop",
    "bonus-world",
    "substr",
    "Jqycp",
    " ismymix",
    "menu-exit",
    "#121212",
    "14_taoung",
    "Jsvxk",
    "strokeStyle",
    "LS | ",
    "bonus-musica",
    "d3d3LmluY3JlZGlib3guY29t",
    "Delete folder",
    "% 0%",
    "requestAnimationFrame",
    "rNhGp",
    "getTimerCall",
    "kYcxO",
    "17_good",
    "scrollY",
    "griser",
    "progress",
    "onended",
    "Android",
    "setPlaying",
    "TvKcZ",
    "QrNAD",
    "func",
    "appstore",
    "sWlTO",
    "#pop-setting #param-dark .bt-onoff",
    "uuidlist",
    "htNby",
    "2019",
    "#pop-info #pop-merch #shop-apparel .bt .txt",
    "$bt",
    "voix4_colors",
    "#mixlist .tab-filter #bt-name .txt",
    "ONzfs",
    "url/",
    ": url('",
    "Safari",
    "gap",
    "control",
    "14_organ",
    "#863214",
    "#watch-info .dedi",
    "addTouchAnimation",
    "myMix",
    "maxLoop",
    "isfavoris",
    "crossOrigin",
    "Yes",
    "pxije",
    "melo2_indien",
    "habiller",
    '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><circle fill="#ffffff" cx="35" cy="35" r="2.25"/><path fill="#ffffff" d="m49.41 41.33c-1.91 3.57-5.95 7.03-6.12 7.17-.43.37-.96.55-1.49.55-.65 0-1.3-.27-1.75-.81-.82-.97-.71-2.42.26-3.25.04-.03 3.55-3.05 5.05-5.84.99-1.84 3.58-9.91 5.63-16.61-3.71-4.75-9.48-7.8-15.97-7.8-11.19 0-20.26 9.07-20.26 20.26s9.07 20.26 20.26 20.26 20.26-9.07 20.26-20.26c0-2.41-.42-4.72-1.2-6.87-1.64 5.21-3.64 11.29-4.66 13.2zm-22.24-6.33c0-4.32 3.5-7.83 7.83-7.83s7.83 3.51 7.83 7.83-3.51 7.83-7.83 7.83-7.83-3.5-7.83-7.83z"/></svg>',
    "#page-splash",
    "param-hdef",
    "zawza",
    "data-date",
    "bt.fullscreenOn",
    "العربية",
    "WKAAs",
    "lastIndexOf",
    "maxTime",
    "YZuQw",
    "xmlClose",
    "#476761",
    "%{count}",
    "touchStart",
    "url",
    "video files missing",
    "Sapna",
    "#2c86fe",
    "preload",
    "metadata_kvp",
    "status",
    "#mixlist #list-week .boxinfo",
    "txt.inputTitle",
    "anime/0_polo.png",
    "\n\t\t<div class='bt bt-haut retry'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-reset'></use></svg></div><div class='txt'>",
    '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m48.5 35.75c-1.8-1.84-1.36-4.24-.98-5.44.1-.3-.18-.6-.49-.52-1.22.29-3.63.75-4.91-.98-1.6-2.16-.58-4.2.16-5.19.19-.25.05-.6-.26-.65-1.03-.18-2.88-.66-3.85-1.93-1.27-1.65-.75-3.49-.31-4.79-1.99-.3-4.08-.29-6.23.1-8.34 1.51-14.78 8.57-15.48 17.02-.94 11.21 7.88 20.6 18.89 20.6 9.99 0 18.17-7.73 18.9-17.53-1.38.38-3.97.81-5.43-.68zm-13.47 5.74c-3.58 0-6.49-2.91-6.49-6.49s2.91-6.49 6.49-6.49 6.49 2.91 6.49 6.49-2.91 6.49-6.49 6.49z"/><path fill="#ffffff" d="m44.79 16.11c.33.1.63.14.77-.13s1.93-3.98 2.1-4.35-.79-1.2-1.76-1.44c-1.17-.29-2.04-.28-2.29.23-.15.3-.24 4.31-.21 4.62.04.3 1.05.98 1.38 1.08z"/><path fill="#ffffff" d="m49.02 23.62c.93.25 3.01-.24 3.27-.79.25-.55.98-6.72-1.08-6.21-1.6.4-2.82 1.05-3.34 2.7-.42 1.34-.16 3.94 1.15 4.3z"/></svg>',
    "exception",
    "uniqsnd",
    "#bt-tool",
    "pop.deleteText",
    "VuQki",
    "playstore",
    "showCircle",
    "HVEwP",
    "#bt-help",
    "destination",
    "Content-Length",
    "appLoadingComplete",
    "getDuration",
    "pictoHoverId",
    "setData",
    "WnBxe",
    "&#128274; Locked",
    "#002055",
    "filter-all",
    "visibility",
    "replaceAll",
    "gppSN",
    " isfavoris",
    "PfulK",
    "html",
    "UYTrP",
    "jethH",
    "sbMES",
    "span.modurl",
    "baisser",
    "bszXc",
    "uohpC",
    "documentElement",
    "WyIvZ",
    "\n      \t</div>\n         <div class='info-box'>\n      \t\t<div class='title'>",
    "getTime",
    "load image ",
    "sKHge",
    "-ld.webm",
    "<b>Thanks</b>: ",
    "getSeconds",
    "hideClock",
    "querySelectorAll",
    ".pagebox .tab-filter .bt.bt-back-to-list",
    "Italiano",
    "wVwwd",
    "ojmqN",
    "storeURL",
    "nbunlike",
    "Norsk",
    "SnAXq",
    "teICr",
    "shop",
    "waitOneLoop",
    "</div>\n\t\t\t<div class='content'>\n\t\t\t\t<div class='box-bt'>\n\t\t\t\t\t",
    "</div>\n\t\t\t<div class='content'>\n\t\t\t\t<div id='convert-loader-box' class='progress-box'><div class='progress-bar'></div></div>\n\t\t\t\t<a class='bt with-icn color download' id='bt-save-file'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-download'></use></svg><div class='txt'>",
    "https://www.youtube.com/incredibox",
    "mode-replay",
    "$inputSearch",
    "Server 2003",
    "#pop-setting #param-import-mod .bt",
    "modeTouch",
    "/mix/",
    "#ic-network-off",
    "pTVEI",
    "Impossible to load language settings. Please reload or force to quit the app then retry.",
    "en-US",
    "incrediboxuser.json",
    "visit_modlist",
    "dialogStillHere",
    "Downloading ZIP",
    "egDjZ",
    "navl",
    "7|2|4|0|5|8|10|9|3|1|6",
    "v3-b3-sunrise",
    "#825FD2",
    '<div class="bck"><div class="txt">',
    "reduce",
    ".img",
    "pop.sharePresentMod",
    "scaleX(0)",
    "<div class='formline'><div class='selectarea'>",
    "qAlDB",
    "game-picto",
    "ajouter",
    "light",
    "bmPox",
    "move",
    "#pop-param #pop-setting #param-dark .label",
    "tab",
    "QeUGg",
    "YTJxy",
    "ratemsg",
    "url(",
    "pt-",
    "myFav",
    "txt.time.tSec.one",
    "drum4_charley",
    " - Density ",
    "#36B460",
    "iaqvg",
    "recminloop",
    "xkpDn",
    "dialog-clipboard",
    "xmEKr",
    "checkIfPoloMuted",
    "9_bass",
    "#9B2323",
    "#mixlist .tab-filter #bt-year .txt",
    "TQLPs",
    "cFRhV",
    "Українська",
    "onloadeddata",
    "dCoGt",
    "cRAqm",
    "disable",
    "#mixlist .tab-filter #bt-mymix .txt",
    ".picto .bck",
    "\n\t\t\t\t\t<br>Evt : ",
    '\n\t\t\t<div class="zone" data-polo-id="',
    "pageX",
    "mouseup",
    "txt.months",
    "mutePolo",
    "HFjrk",
    "<br>----------\n\t\t\t\t\t<br>App.device : ",
    "ThFlL",
    "#371464",
    "reactiver",
    "4|3|0|2|1",
    "ZymXm",
    "Chrome",
    "image/game-bck.jpg",
    "BVXup",
    "shake",
    "1_lead",
    "class",
    "open",
    "fpTdR",
    "melo4_hu",
    "\t\t\t<bonus id='",
    "RudPx",
    ".line .box-action",
    "#e11923",
    "wjYYv",
    "#bt-tool .bck",
    "The Love",
    "日本語",
    "tmp-uuid",
    "bind",
    "getFullYear",
    "reloop",
    "7_tuk",
    "</div></div><div class='hitzone'></div></div>\n\t\t\t\t</div>",
    "coeur1_oaaah",
    "pop.shareLoveIt",
    "hasClass",
    "<div class='icn-box'><svg class='svg-box icn-gray spin'><use xlink:href='#ic-loader'></use></svg></div>",
    "#home",
    "./lang/",
    "xml",
    "touchEnd",
    "hBWZT",
    "vars",
    "<span class='name'>",
    "7_bourdon",
    "#reading-bar",
    "responseType",
    "svgChangeFill",
    "get",
    "timestamp",
    "qrtHZ",
    ".ctrl",
    "ZHbEe",
    "EpDiv",
    "predrop_flow",
    "ph4/api.php?q=mix-save",
    "IysKb",
    "XLaUe",
    "update",
    "false",
    "submit",
    "values",
    "first",
    "<div class='bul'><svg class='svg-box'><use xlink:href='#ic-check'></use></svg></div>",
    "webkit-playsinline",
    ".box .pop .icon .bck .svg-box use",
    "folder",
    "darkmode",
    "map",
    "openFullscreen",
    "effet5_tumttt",
    "#pop-follow #bt-modders",
    "image/icon.jpg",
    "execCommand",
    "(pointer: coarse)",
    "ZVmzy",
    "dhzcO",
    "total",
    "change",
    "drawPoloX",
    "week",
    "\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t<div class='info'>\n\t\t\t\t\t\t\t\t<span class='title'>",
    "ueWQF",
    "GnpbQ",
    '</div></div><div class="hitzone"></div>',
    "Uninstall",
    "#box-stage",
    "arc",
    '{}.constructor("return this")( )',
    "</div><div class='bck'><svg class='svg-box'><use xlink:href='#ic-eye'></use></svg></div></div>\n\t\t\t",
    "app.html",
    "mMySs",
    "access_full_xp",
    "#pop-follow #bt-privacy",
    "error",
    "appVersion",
    "quZZn",
    "headphoneTweenUpHide",
    ".formzone #input-email",
    "txt.result.one",
    "getAllItem",
    "JxFEZ",
    ".title",
    "CLZiW",
    "replace",
    "RgbqG",
    "Delete file",
    "#5f7e7b",
    "</span>\n\t\t\t\t\t\t\t\t<div class='dj'><span class='name'>",
    "classic",
    "form[name=form-search-mix] .bt",
    "13_tromp",
    "vclme",
    "Mod update",
    "gameFrontBot",
    "voice2_chillin",
    "Rxqhd",
    "maxTopY",
    ".pop#",
    "<span class='date' data-date='",
    "UNGrQ",
    "fluid",
    "rontG",
    "' maxlength='26' autocorrect='off' spellcheck='false'/></div>\n\t\t\t\t\t\t<div class='formline ic-title'><div class='icn-box'><svg class='svg-box'><use xlink:href='#ic-note'></use></svg></div><input type='text' id='input-title' placeholder='",
    "popIn",
    "bt.myMix",
    "leave",
    "\n\n---------------------------\n\nDownload the app: https://www.incredibox.com/info/store",
    "getBusy",
    "txt.randomTitle",
    "-hd.",
    "WOBDb",
    "removeRecursively",
    ".tab-filter:visible",
    "prepareVideo",
    "%{name}",
    "Close",
    "oncanplaythrough",
    "datedb",
    "DqHYm",
    "11_parimba",
    ".polo[data-polo-id='",
    "#EB4B4B",
    "top50Info",
    "4|0|1|3|10|5|9|7|6|11|8|2",
    "#pop-info #pop-follow #bt-faq .txt",
    "target",
    "aHR0cHM6Ly93d3cuaW5jcmVkaWJveC5jb20v",
    "focusin",
    "bt.share",
    "ceil",
    "Write folder",
    "JIFgA",
    "AZFAH",
    "xDKgY",
    "pop.convertMixTitle",
    "shareWithOptions",
    "maJwo",
    "_blank",
    "Wekiddy",
    "#14321E",
    "prototype",
    "pop.shareMixSavedPlaylist",
    "rxzfX",
    "empty",
    "clientWidth",
    "#pop-info .tab#tab-credit .txt",
    "wloQz",
    "@2x.",
    "%{modcrew}",
    "visible",
    "Vista",
    "private",
    "Report bug",
    "#box-video",
    "getLoop",
    "_ _ _ _",
    "abcdefghijklmnopqrstuvwxyz",
    "XLScu",
    "profile_url",
    "img/bt-stores-",
    "XHR ",
    "predrop",
    "cDfBH",
    "\n\t\t\t\t\t<br>DJ : ",
    "ARfRP",
    "v4-b1-love",
    "txt.replayText",
    "peCTr",
    "imgSprite",
    "scrollTop",
    "obhRK",
    "bt.later",
    "#home #load-box",
    "saveMix",
    "foFeF",
    "predrop-sailor",
    "#pop-info #pop-merch .bt",
    "forEach",
    "v3-b2-dance",
    "hide",
    "#787DFF",
    "#t-duration",
    "zzctb",
    "#ic-loader",
    "var app",
    "\n\t\t\t\t<div class='title'>Menu</div>\n\t\t\t\t<div class='content'>",
    "plugins",
    "KwEbb",
    "dYLCW",
    "MVGGs",
    "mixbanner",
    "txt.mixlistEmpty",
    "9_kum",
    "YFpjP",
    "return (function() ",
    " 月 ",
    "recover",
    "oTransitionEnd",
    "pointe",
    "txt.modlistInfo1",
    "Read the doc",
    "MEfOB",
    ".box-popup#pop-info",
    "xQKLa",
    "' bonus='",
    "OPR/",
    "#pop-setting #param-import-mod input#inputZipLocalMod",
    "modeClick",
    "umyDB",
    "App Cordova detected, should have hostname localhost",
    "soloPolo",
    "\n      \t\t\t</span>\n            </div>\n      \t</div>\n      ",
    "touchcancel",
    "<br>Format : ",
    ".json",
    "clipboard",
    "bodyclose",
    "createBuffer",
    "length",
    "global",
    "&hashtags=musicApp,beatbox,pumpItUp&related=incredibox_%3AThe%20Incredibox%20official%20Twitter%20account!",
    "#779295",
    "incredimods",
    "brWys",
    "anXoS",
    "bonusloopA",
    "fr/",
    "Sizvf",
    "unlike ok",
    ".pagebox#box-modio .tab-filter #bt-filter-all",
    "WfydC",
    "year",
    "#mixlist .tab#tab-latest .txt",
    ".box-popup#pop-switch",
    "function",
    ".boxline",
    "stopSound",
    "v7-b1-kofitez",
    "CRprY",
    "polo-sprite-tshirt.png",
    "open clicked",
    "waiting",
    "effect3_cry",
    ".pagebox.show",
    "ERROR",
    "eIzli",
    "openURL",
    "#19d428",
    "4|0|1|3|2",
    "JCVYL",
    "static",
    "\n         </div>",
    "sjYqY",
    "sort",
    "#pop-param .tab#tab-tuto .txt",
    "keepAwake",
    "#mixlist .tab#tab-mixlist .txt",
    "#home #home-bt-list",
    "JPxUq",
    ";\n\t\t\t--col3 : ",
    "readonly",
    "#1EB482",
    "TrQQt",
    "21_bonus_flow",
    "mIsTY",
    "#pop-param #bloc-tuto1 .txt span",
    "voix1_isit",
    "onerror ",
    "input",
    "<div class='icn-box'><svg class='svg-box'><use xlink:href='#ic-modder'></use></svg></div></span></div>\n      \t\t\t<div class='date'>",
    "/asset-v",
    "aEGrF",
    "user[type='remove']",
    "#watch-info .offline .txt",
    "wwAxA",
    "getName",
    "setSolo",
    "$btR",
    "<div class='bul'><svg class='svg-box'><use xlink:href='#ic-",
    "yyWrZ",
    "big column",
    "1_poum",
    "link",
    "context",
    "app",
    "#home-bt-modlist",
    "#828282",
    "</div>\n\t\t\t\t<div class='text'>",
    "hgwHx",
    "07_asap_bee",
    "bonus2_follow",
    ".bt",
    "escape",
    "melo1_nananana",
    "VzAaW",
    "rebuilding audio",
    "hideLoader",
    "getHours",
    "onBoxOpenEnd",
    "event",
    "blur",
    "ph4/api.php?q=mail",
    "#watch-info",
    "text",
    "KHjFy",
    "WNvZF",
    "BhAUr",
    "next",
    "blyTp",
    "-ld.png",
    "bat",
    "ZbOkO",
    "Sorry, the app encountered a technical problem.",
    "url(./img/popup-mobile.jpg)",
    "lockme",
    "titleTweenUpHide",
    "image/game-picto.png",
    "scroll",
    "toMPH",
    "hcKsR",
    "overlapW",
    "sfZDR",
    "pop.alreadyVotedTitle",
    "FKXcX",
    "closeComplete",
    "RvoEn",
    "info",
    "jqpQg",
    "$pop",
    " ismodinstalled",
    "canvas-bt-bonus-",
    "touchend",
    "#2B0F02",
    "effet5_rythme",
    "bonusList",
    "XzHCL",
    "bpdyk",
    "replaceAt",
    "arrowleft",
    "#BA7B3D",
    "melo4_tatouti",
    "modslist",
    "popup-album",
    "#23BEE1",
    "spzZE",
    "minLoop",
    "HcZld",
    "KSoXz",
    "application/javascript",
    "#bt-stop",
    "Folder not found",
    "Eagle",
    "thumb_640x360",
    "fQfBN",
    "#home #box-version .txt",
    '" width="86" height="86"></canvas>\n\t\t\t\t<div class="icon">\n\t\t\t\t\t<div class="icn-bck"></div>\n\t\t\t\t</div>\n\t\t\t\t<div class="hitzone"></div>\n\t\t\t</div>',
    "mode-watch",
    "\t</loop>\n",
    "#pop-merch #shop-apparel .bt",
    "bonus",
    "eLWVJ",
    " 年 ",
    "user-guid",
    "Unknown entry type",
    "EUkwI",
    "down",
    "tuto1",
    "NxZUx",
    '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m38.29 29.94c-9.04-3.6-17.12-1.7-26.01 2.5 3.57 9.16 8.13 16.09 17.18 19.69 9.04 3.6 17.12 1.7 26.01-2.5-3.57-9.16-8.14-16.09-17.18-19.69zm2.14 13.71c-1.44 3.62-5.54 5.39-9.16 3.94-3.62-1.44-5.39-5.54-3.94-9.16 1.44-3.62 5.54-5.39 9.16-3.94 3.62 1.44 5.39 5.54 3.94 9.16z"/><path fill="#ffffff" d="m56 33.26c.24.53.22.92-.19 1.16-.63.37-.54.31-.97.55-.35.2-.66.09-1.05-.49-4.28-6.24-7.45-9.17-13.95-11.7-6.46-2.51-11.59-2.25-17.21-1.37-3.23.51-3.44-.35-2.62-1.29s2.71-1.09 2.5-2.05c-.22-1.01-2.94.6-3.94-.1-1.18-.83 1.5-2.7 5.61-3.57 9.65-2.04 24.06 1.68 31.82 18.85z"/></svg>',
    "<div class='bt bt-round bt-big deletemodbox'><div class='bck color-bck-red1'><svg class='svg-box'><use xlink:href='#ic-trash'></use></svg></div><div class='hitzone'></div></div>",
    "de-",
    ".preload-mod",
    "animateFavIcon",
    "djname",
    "restore",
    "browser",
    "zh-CN",
    "animateFadeIn",
    "deleteMixById",
    "vfCKH",
    "app.json",
    "fadeOut",
    "drum5_charley",
    ".bac",
    "Kabikabi",
    "test",
    "Unxoz",
    "getMix",
    "fGUAi",
    "ru/",
    "mIBDb",
    "\n\t\t\t\t<div class='boxstat liked'><div class='txt'>",
    "user[type=bonus]",
    "PCKzf",
    "cqsXP",
    "toLowerCase",
    "zFDcG",
    "miniPlayer",
    ".jpg",
    "<div class='title'>",
    "mkagZ",
    "xmlOpenAction",
    "gkIMF",
    "Satisfied",
    "launchVideo",
    "16_djindr",
    "trigger",
    "usedTouchStart",
    "percent",
    "yEalV",
    "date_live",
    "v9-b2-urfo",
    "ackdH",
    "BBXiU",
    "Mod bug report",
    ".spinner-box",
    "and",
    "txt.tuto1",
    "desactiverCtrl",
    "nMOkU",
    "\n\t\t\t\t\t\t\t",
    "src",
    ".pop .box-bt .bt:last",
    "now",
    ".formzone #input-title",
    "qblvw",
    "qQhep",
    "contains",
    "<div class='bt bt-round bt-big watch color-green'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-eye'></use></svg></div><div class='hitzone'></div></div>",
    "QIaEU",
    "txt.mixlistInfo",
    "app.",
    "bonusendloopA",
    "pop.deleteTitle",
    "image/icon",
    "JGKvC",
    "spin",
    "keydown",
    "\n\t            \t",
    "bonus-felicidade",
    "BHyUv",
    "#tab-latest",
    "code",
    "audio/mpeg",
    "lEyEM",
    "App feedback",
    "style",
    "vyQiZ",
    "save",
    "https://mod.io/u/",
    "gHhgN",
    "focusout",
    "<div class='bt bt-haut download hoverLocked'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-download'></use></svg></div><div class='txt'>MP3</div><div class='ic-locked'><svg class='svg-box'><use xlink:href='#ic-lock'></use></svg></div><div class='hitzone'></div></div>",
    ".formline:not(.ic-private)",
    "BqCsw",
    "Erreur de lecture vidéo",
    "localmods.json",
    "IPC missing",
    "showLoader",
    ".stat",
    "load ",
    "YIdLg",
    "#bt-minimize",
    "VusWn",
    "dataDirectory",
    "guid",
    "<div class='marker' style='left:",
    "params",
    "</i>",
    "val",
    "BHjcK",
    '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m32.92 42.22c-3.19-3.74-3.2-8.43-1.45-11.1 2.59-3.96 4.38-6.05 4.38-6.05s4.28 2.52 4.43 8.48c.06 2.28-.3 5.78-3.2 8.67 3.36-.6 6.69-2.55 8.53-5.39 2.66-4.11 2.98-9.81.48-14.12-4.33-7.47-13.17-11.29-13.17-11.29s.61 5.59-7.67 13.22c-3.73 3.43-3.36 9.32-.08 12.72 2.02 2.1 4.62 3.91 7.76 4.87z"/><path fill="#ffffff" d="m45.09 46.81h-20.18c-1.21 0-2.19.93-2.19 2.07v6.49h24.56v-6.49c0-1.15-.98-2.07-2.19-2.07z"/></svg>',
    "eucYW",
    "</div>\n\t\t\t<div class='text'>Downloading ZIP</div>\n\t\t\t<div class='content'>\n\t\t\t\t<div class='modicon'></div>\n\t\t\t\t<div class='progress-box show'><div class='progress-bar'></div></div>\n\t\t\t\t<div class='box-bt'>\n\t\t\t\t\t<div class='bt with-icn color uninstallmod'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-mod-delete'></use></svg><div class='txt'>Remove</div></div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt with-icn color goplaymod'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-play'></use></svg><div class='txt'>Play</div></div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt with-icn color gomodlist'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-download'></use></svg><div class='txt'>Imported</div></div><div class='hitzone'></div></div>\n\t\t\t\t</div>\n\t\t\t</div>",
    "#home #box-version",
    "phECT",
    "modio_json",
    "ZKmGG",
    "bt.nope",
    "#D20A0A",
    "#box-picto",
    "count",
    "\n      \t<div class='bck-box'>\n      \t\t<div class='img-box'></div>\n      \t\t",
    "#5F3CA0",
    "feedback@incredibox.com",
    "looptime",
    "MxrZu",
    "#371919",
    "platform",
    "</div><div class='bck'><svg class='svg-box'><use xlink:href='#ic-like'></use></svg></div></div>\n\t\t\t\t<div class='boxstat viewed'><div class='txt'>",
    "20090915",
    "'>\n",
    "dqYGN",
    "KMFvO",
    "LJkjr",
    "Audio API",
    "ajax",
    ".tabbox .tab",
    "XwyRe",
    "flashme",
    "froze",
    "app.js not blob",
    "#825fd2",
    "attr",
    "zh-hant",
    "nGRJk",
    "#pop-follow .bt.color-tumblr",
    "zAfSa",
    "#bt-bonus-",
    "GzrjF",
    "ipzeJ",
    "kkGEl",
    "#pop-merch #shop-album svg",
    "#mixlist .tab-filter #bt-myfav .txt",
    "setSilence",
    "anime",
    "6_cribasse",
    "load local mods",
    "bonus-chegou",
    '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m49.71 41.97c-3.61 3.07-7.83 5.1-11.61 5.85v-19.95h10.71c.97 0 1.75-.78 1.75-1.75s-.78-1.75-1.75-1.75h-10.32c1.67-1.12 2.76-3.03 2.76-5.19 0-3.45-2.8-6.25-6.25-6.25s-6.25 2.8-6.25 6.25c0 2.16 1.1 4.06 2.76 5.19h-10.32c-.97 0-1.75.78-1.75 1.75s.78 1.75 1.75 1.75h10.71v19.95c-3.78-.76-8-2.78-11.61-5.85l-5.32 1.4c5.32 7.08 14.58 11.68 20.03 12 5.44-.33 14.7-4.93 20.03-12zm-14.72-25.53c1.52 0 2.75 1.22 2.76 2.74 0 1.52-1.23 2.75-2.74 2.76-1.52 0-2.75-1.22-2.76-2.74 0-1.52 1.22-2.75 2.74-2.76z"/></svg>',
    ".icon-game-bt-solo",
    "mHGwN",
    "' class='",
    "tUnXv",
    "start",
    "asset-v6/",
    "getId",
    "melo3_armo",
    "ilxqk",
    "mtTCG",
    " 50",
    "socialsharing",
    "getImageData",
    "hideYourself",
    "clientHeight",
    "islatest",
    "running",
    "#cnv-stage",
    "liked already disabled",
    ".line[data-mod-v=",
    "recmaxloop",
    "<div class='bt bt-haut link'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-link'></use></svg></div><div class='txt'>",
    "cropGap",
    "msg",
    "23_bonus_bdb",
    "mode-record",
    "SBEiQ",
    "animateFadeOut",
    "asset-v9/",
    "FGWfX",
    "#FA5050",
    "Bcprh",
    "#t-spent",
    "listYear",
    "maxBounceY",
    ".png",
    "openBig",
    "notfound",
    "jhUoH",
    "hasOwnProperty",
    "#pop-param .tab#tab-setting .txt",
    "arrowright",
    "unshift",
    "ontouch",
    "Mac OS X",
    "absorber",
    "getAllMix",
    "getTotalLoop",
    "tqUer",
    "file <b>",
    "txt.inputEmailSender",
    "v6-b1-alive",
    "?subject=",
    "stage",
    "anime/0_polo-ld.png",
    "delete_db_failed",
    "voix2_ride",
    "user aborted",
    "ZtUAO",
    "form[name=form-search-mod]",
    "WVXqc",
    "moveDrag",
    "duration",
    "mix-saved",
    "pop.bonusUnlockText",
    "IskIb",
    "Info",
    "#mixlist .box-info .offline .txt",
    "<br><br>\n            \t",
    "replacerFini",
    "<div class='formline ic-private'>\n\t\t\t\t\t\t\t<div class='icn-box'><svg class='svg-box'><use xlink:href='#ic-eye'></use></svg></div>\n\t\t\t\t\t\t\t<div class='bt-onofftext active'>\n\t\t\t\t\t\t\t\t<div class='slider'></div>\n\t\t\t\t\t\t\t\t<div class='txtbox'>\n\t\t\t\t\t\t\t\t\t<div class='label'>",
    " hostname",
    "<div class='boxstat download'><div class='txt'>",
    "pop.bonusFindPreviousText",
    "cntBoucle",
    "AHZHL",
    "deshabiller",
    "unmute",
    "fwKrI",
    "user-djname",
    "&url=",
    "json",
    "setSelectionRange",
    "ready",
    "gameFrontTop",
    "splash/",
    "ismod",
    "media_supported",
    "mode-random",
    "minTopY",
    "melo2_flute",
    "rLkmY",
    "\t<loop boucleA='",
    "model",
    ".formline",
    "ztyww",
    "JvBDF",
    "application/octet-stream",
    "https://www.incredibox.com/",
    "thumb_1280x720",
    " isusermod",
    "' picto='",
    "image/game-front-top.png",
    "async",
    "ger",
    "drawH",
    "voice3_yeah",
    "zwjot",
    "txt.easyDownload",
    "xSRoR",
    "sprEyelid4Y",
    "TouchEvent",
    "Firefox",
    "HhmUx",
    "rollover",
    "appendPolo",
    "animation",
    "opacity",
    "pop.shareTitle",
    "1|3|0|2|4",
    "<div class='data'>",
    "Do you really want to clear all caches and local files?",
    "$text",
    "BbqHx",
    '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m19.24 40.25c-2.4 2.4-4.5 8.4-4.5 8.4s6-2.1 8.4-4.5z"/><path fill="#ffffff" d="m25.97 46.98c-2.4 2.4-4.5 8.4-4.5 8.4s6-2.1 8.4-4.5z"/><path fill="#ffffff" d="m46.11 37.37 6.67-11.07c1.63-2.7 1.38-8.12.26-9.23s-6.52-1.36-9.23.26l-11.07 6.67-12.18-.23-5.71 5.71 12.89 12.89 12.89 12.89 5.71-5.71zm-10.82-10.82 11.07-6.67 3.87 3.87-6.69 11.05z"/></svg>',
    ".bt.search",
    "<div class='box-action'>",
    "playsinline",
    "#page-splash #sp-title",
    "onBoxCloseEnd",
    '" />\n',
    "stopHidingYourselfComplete",
    "#ic-",
    "getDeleting",
    "ios",
    "pop.toShortTitle",
    "\\s*\\([^;]*?\\);?|",
    "BqxHB",
    "?v=",
    "soundB",
    "#mixlist #list-day .boxinfo",
    " modio",
    "hBCdb",
    "rWiFT",
    "setTranslation",
    "ZnSqZ",
    "isoffline",
    "0|1|2|4|3",
    "play",
    ".tabbox .tab#tab-",
    "some",
    "#551E05",
    "Musica",
    "onstatechange",
    "BGTlI",
    "replayStart",
    "xmlCloseAction",
    "msMaxTouchPoints",
    "popupDragViewed",
    "ismymix",
    "#pop-tuto .slideshow",
    "logo",
    "#game",
    "Polski",
    "isFullScreenable",
    '<div class="picto empty"><div class="bck"></div><div class="hitzone"></div></div>',
    "Not found",
    " video",
    "iMCcj",
    "hWTAQ",
    "InAppBrowser",
    "Santa",
    "4194760BhnVzG",
    ".bkg-icon",
    "onload",
    "#box-picto .picto",
    "-320kbps",
    "#1e96be",
    "xohmg",
    "iVfAu",
    "JeZGx",
    "bt.ok",
    "\t\t\t<polo id='",
    "anime/",
    "sound/ogg/",
    "activerCtrl",
    "RHCCu",
    "pop.infoTitle",
    "Opera",
    "pop.noNetworkText",
    "regarde",
    "expediteur",
    "bt.yes",
    "allowSleepAgain",
    "Xgswn",
    "transform",
    "no language found",
    "scaleX(",
    "iuSGr",
    "#pop-follow #bt-faq",
    "readAsText",
    "hssAd",
    "CHRFd",
    "cnv-clock",
    "UfLaM",
    "type",
    "#pop-dialog",
    "UuTus",
    "debug",
    "fade-all",
    "modFilesError",
    "ckZCD",
    "rKsFS",
    "mix/",
    "MYfRJ",
    "#pop-follow .bt.color-twitter",
    "parent",
    "app.js",
    "#game #box-bt1 .bt",
    ".bt.save",
    "IUXFZ",
    "modio.json",
    "ptuLb",
    "#pop-credit .logo",
    "animateOpen",
    "17_wa",
    "createWriter",
    "3|5|0|1|2|4",
    "<div class='bt bt-round bt-big modiocreator'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-modder'></use></svg></div><div class='hitzone'></div></div>",
    "moment",
    "network",
    "floor",
    "hxwKf",
    "eRFIw",
    "predrop_urfo",
    "getReader",
    "demo/",
    '<mix version="flash">\n',
    "v8-b1-riviera",
    "createEvent",
    "&nbsp;🥳",
    "TGXYf",
    "#A16224",
    "#home #home-dedicated",
    "#pop-follow .bt.color-instagram",
    '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m47.05 31.66c1.89-.04 3.9-.14 4.59-.14 2.39 0 2.47-3.98.08-3.98h-25.78l-11.56 21.73h42.25z"/><path fill="#ffffff" d="m38.48 14.41c-.17-.26-1.36.4-2.24.3-.41-.05-1.37-.28-1.84-.42s-1.89-.29-2.31.08c-.14.12-1.55 3.06-2.27 4.69-2.55.02-7.28 0-8.06 0-2.39 0-2.47 3.98-.08 3.98h20.46l-3.67-8.63z"/></svg>',
    "xmlAction",
    "iPadPro",
    "waitForReloop",
    "FjvpW",
    "mymix",
    "14_pouin",
    "cbck",
    "sprPupW",
    "darkback",
    "exec",
    "pop.shareMixSaved",
    "$div",
    "modfile",
    "GWvNz",
    "bonus-dance",
    ".line[data-key='mix-",
    "pop.rateText",
    "#pop-info #pop-follow .title",
    "globalAlpha",
    "ZMKWq",
    "eMVcu",
    "directory",
    "popup-info",
    "htmlExt",
    "bt.gotit",
    "hostname",
    "VKGaz",
    "$name",
    "text/css",
    "BeLYy",
    "3_kosh",
    "#ic-search",
    "' when='",
    "bonus_kabikabi",
    "#pop-setting #param-safe .bt-onoff",
    "pop.formEmailTitle",
    "istop50",
    "\n\t\t\t\t\t<br>System : ",
    "pop.alreadyVotedText",
    "...",
    "#32b441",
    "data-key",
    "Русский",
    "undefined",
    "browserFullVersion",
    "drawW",
    "convert-mix",
    "XZGeI",
    "umzok",
    "vTOVe",
    "dataURL",
    "BRsAa",
    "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",
    "onLoopsFinished",
    "hnuZC",
    '<div class="bt bt-light" id="bt-open-settings"><div class="bck"><div class="txt">',
    "_system",
    "</div><div class='text'>",
    "</div>\n\t\t\t\t\t<div class='btzone'>\n\t\t\t\t\t\t<div class='bt bt-round bt-big valid'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-check'></use></svg></div><div class='hitzone'></div></div>\n\t\t\t\t\t</div>\n\t\t\t\t\t<input type='submit' style='visibility:hidden;position:absolute'/><div class='clear'></div>\n\t\t\t\t</form>\n\t\t\t</div>",
    "nFjtd",
    "RYIMU",
    "App exclusivity",
    "nwlif",
    "pop.bonusPlayingText",
    "(((.+)+)+)+$",
    "hXxzV",
    ".rating",
    "RqTDG",
    "ElHwW",
    "ogg",
    "HTMLCanvasElement",
    "bIfaM",
    "#64B92D",
    "KhBBo",
    "position",
    "sprEyesH",
    "ROxjT",
    "nzDUg",
    "pop.notFoundTitle",
    '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#FFFFFF" d="m47.19 29.24h-2.79v-5.39c0-4.27-4.06-9.04-9.49-9.05-5.43 0-9.49 4.79-9.49 9.05v5.39h-2.61c-1.27 0-2.31 1.04-2.31 2.31v17.33c0 1.27 1.04 2.31 2.31 2.31h24.38c1.27 0 2.31-1.04 2.31-2.31v-17.33c0-1.27-1.04-2.31-2.31-2.31zm-18.28-5.39c0-2.26 2.34-5.56 6-5.57 3.67 0 6.01 3.3 6.01 5.57v5.39h-12v-5.39z"/></svg>',
    "#6E96A0",
    "8_campan",
    "nKYlq",
    "deviceModel",
    "vBgTw",
    "path",
    "URFO",
    "hideQuarter",
    "add",
    "#110521",
    "vPYvf",
    "bonus-alive",
    "sound/",
    "#home #home-bt-switch",
    "drawHeadH",
    "tryConnectDB",
    "GLjqK",
    "$dj",
    "YNxqt",
    "fadeIn",
    "#pop-switch .title",
    "txt.mixlistNoCo",
    "#watch-info .dj",
    ".pagebox#box-modio .tab-filter .bt-back-to-list .txt",
    "sndA",
    "0_polo.png",
    "catch",
    "invalid",
    "report bug",
    "sZpCB",
    "<br>Version : ",
    "soundA",
    "oteCh",
    "mediaCapabilities",
    "onerror",
    "Twitter",
    "' value='' maxlength='254' autocorrect='off' spellcheck='false'/></div>\n\t\t\t\t\t</div>\n\t\t\t\t\t<div class='btzone'>\n\t\t\t\t\t\t<div class='bt bt-round bt-big valid'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-check'></use></svg></div><div class='hitzone'></div></div>\n\t\t\t\t\t</div>\n\t\t\t\t\t<input type='submit' style='visibility:hidden;position:absolute'/><div class='clear'></div>\n\t\t\t\t</form>\n\t\t\t</div>",
    ".bt-number",
    "unhide",
    "nblike",
    "zvVBQ",
    "FPVWX",
    "12_d_invaders",
    "ygkwn",
    "bt.save",
    "osVersion",
    "showImage",
    "bbCMg",
    "fromFlash",
    "#watch-info .date, .box-info .date",
    "js/apps.js",
    "NSlHM",
    "rgba(255, 255, 255, ",
    "TfvMj",
    "lDGdW",
    "LjHyy",
    "vrTEt",
    "getStatFavOnline",
    "utyJk",
    "es/",
    ".bt.icon",
    "touch",
    "file plugin missing",
    "Paul<br><span>",
    "onPress",
    "delayedCall",
    "transition",
    "prop",
    "pop.toShortText",
    "%,0)",
    "animearray",
    ".pagebox#box-search input#input-search",
    "deleteOldLocalMixes",
    "param",
    "yJXhZ",
    "recmintime",
    "#reading-buffer",
    "_self",
    "fjdlu",
    "JjLdS",
    "App for browser detected, should run in https protocol",
    "$btcMute",
    "backbutton",
    "showBck",
    "XQhlW",
    "6_tek",
    "#box-bt",
    "keep",
    "img/share/share-v",
    "<div class='boxstat top50'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-trophy'></use></svg></div></div>",
    "index.html",
    "ph4/api.php?q=mix-stat",
    "-bonus-complete",
    "#pop-info .box-tab .tab",
    "#game #box-top #box-bt #bt-clock",
    "sprEyesY",
    "polo-sprite",
    "epmAv",
    "sound",
    "yaNSc",
    "(display-mode: standalone)",
    "key",
    "jnmqv",
    '" polo="-1" picto="',
    "FgvdO",
    "width",
    "setTargetAtTime",
    "Reload",
    "_data",
    ".formline.ic-private svg use",
    "sortArrayMix",
    "mod",
    "arrowup",
    "download",
    "&#128564;",
    "getData",
    "load",
    "wKkST",
    "NQLvw",
    "reload",
    "' playing='true'/>\n",
    "UeIld",
    "oanimationend",
    "yZOSK",
    "16_aoun",
    ";return tmpvar;",
    "#convert-loader-box",
    "11_nugu",
    "_b.ogg",
    '<div class="bt bt-light" id="bt-exit-app"><div class="bck"><div class="txt">',
    "cBYKn",
    "playlist",
    "isLastLoop",
    "uniqueId",
    "&#128533;",
    "pyDDL",
    "getPicto",
    "px)",
    "latestMixInfo",
    "5|2|0|6|4|1|3",
    "NDetH",
    ".pagebox#box-modio .tab-filter #bt-filter-installed",
    "content",
    "getBonusList",
    "Env bug",
    "NpTPI",
    " islatest",
    "bonus-miss",
    "effet1_poulll",
    "Canvas",
    "#ic-mod-down",
    "&#129488;",
    "#pop-language .box-lang .bt",
    '</div>\n\t\t\t<div class=\'content\'>\n\t\t\t\t<form action=\'javascript:void(0)\' method=\'post\' target=\'_self\' autocomplete=\'off\'>\n\t\t\t\t\t<div class=\'formzone\'>\n\t\t\t\t \t\t<div class="formline ic-name"><div class="icn-box"><svg class="svg-box"><use xlink:href="#ic-user"></use></svg></div><input type="text" id="input-name" placeholder="',
    "show",
    "hLZlq",
    ".modurl span",
    "1|2|4|3|0",
    "XfwmN",
    "cGLGO",
    "</b> bug",
    "eLMwk",
    "cEiMz",
    ".pt",
    "manufacturer",
    "\n\t\t\t<div class='text'>",
    "' value='",
    "showDirectoryPicker",
    "beat4_ptttpeu",
    "translate(",
    "tuPNr",
    "RiDlb",
    "country",
    "uuid",
    "seriesname",
    "pop.dragDropTitle",
    "EUkzY",
    "CSvGQ",
    "bug",
    "02_kevin",
    "100%",
    "ph4/api.php?q=live",
    "rzcoD",
    "getPlaying",
    ".loader",
    "12_hou",
    "WqqfN",
    "visitShop",
    "charCodeAt",
    "data",
    "$bck",
    "custom",
    "playSound",
    "#0048C3",
    "</div>\n            <div class='text'>\n            \t",
    "BqhmL",
    "csnER",
    "</span>",
    "modio",
    "MgOhF",
    "JaZJh",
    "cligne",
    ".bt.deletemodbox",
    "toRDj",
    "trace",
    "popup-modcredit",
    '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m58.79 27.62c-.72-1.84-11.67.73-24.46 5.74s-22.57 10.57-21.84 12.41c.35.9 3.16.74 7.43-.24 0 0-.01.01-.02.02 4.77 6.81 13.72 9.76 21.8 6.59s12.64-11.41 11.51-19.65c0 0-.02 0-.03 0 3.8-2.18 5.97-3.98 5.62-4.88z"/><path fill="#ffffff" d="m32.65 29.08c6.1-2.39 12-4.32 16.73-5.47-4.89-6.2-13.4-8.78-21.13-5.75s-12.21 10.71-11.59 18.58c4.25-2.36 9.89-4.96 15.99-7.35z"/></svg>',
    "$icon",
    "iPhone",
    "IiRUE",
    "IqMbA",
    ".icon-game-bt-delete",
    "data:image/svg+xml",
    "' data-zip-url='",
    "tsqij",
    "maxTouchPoints",
    "wind",
    "LkMTS",
    "cos",
    "CyRMd",
    "melo5_siffle",
    "param-dark",
    "');\n\t\t",
    "offsetHeight",
    "<br>",
    "cRBvy",
    "#watch-info #bt-save .txt",
    " KB\n",
    "beat1_boom",
    "DQCkX",
    "RpTmF",
    "Folder",
    "numberOfChannels",
    "5_koungou",
    '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m56.95 28.37s-5.09.87-10.15 4.4c.05.72.09 1.45.09 2.2 0 8.65-3.47 15.01-6.07 18.57 3.68-.51 8.5-2.15 12.26-7.09 5.66-7.44 3.87-18.08 3.87-18.08z"/><path fill="#ffffff" d="m25.48 23.01c-2.95-2.79-5.39-3.91-5.39-3.91s-.95 2.45-1.25 6.31c1.52.59 3.27 1.39 5.08 2.47.41-1.77.95-3.4 1.56-4.87z"/><path fill="#ffffff" d="m35 16.46s-7.39 6.82-7.39 18.5 7.39 18.5 7.39 18.5 7.39-6.82 7.39-18.5-7.39-18.5-7.39-18.5z"/><path fill="#ffffff" d="m51.16 25.42c-.3-3.86-1.25-6.31-1.25-6.31s-2.44 1.12-5.39 3.9c.61 1.48 1.15 3.1 1.56 4.87 1.81-1.08 3.55-1.88 5.08-2.47z"/><path fill="#ffffff" d="m13.05 28.37s5.09.87 10.15 4.4c-.05.72-.09 1.45-.09 2.2 0 8.65 3.47 15.01 6.07 18.57-3.68-.51-8.5-2.15-12.26-7.09-5.66-7.44-3.87-18.08-3.87-18.08z"/></svg>',
    "%{version_name}",
    '<svg viewBox="0 0 407 80" xmlns="http://www.w3.org/2000/svg"><style type="text/css">.st0{fill:#FF00FF;}.st1{fill:#00FF00;}</style><path d="M58.1,6.3c0.3-1.4,1.6-2.4,3-2.3h3c0.7,0,1.4,0.3,1.8,0.9c0.4,0.7,0.5,1.5,0.2,2.3L48.6,76c-0.3,1.4-1.6,2.4-3.1,2.3h-3  c-0.7,0-1.4-0.3-1.8-0.9c-0.4-0.7-0.5-1.5-0.3-2.2L58.1,6.3z"/><path d="m75.7 55.1 10.7-17.7c1.8-3.2 4.2-6 7-8.4 2.4-1.9 4.4-2.8 6.1-2.8h2.2c0.9 0 1.8 0.1 2.6 0.5 0.8 0.6 1.3 1.5 1.5 2.5 0.4 1.3 0.2 3.3-0.6 5.8l-11.6 41.8c-0.1 0.8-0.8 1.5-1.7 1.4h-5.4c-1 0-1.3-0.8-0.8-2.4l10.8-35.2c0.4-1.2 0.7-2.4 0.8-3.6 0-0.6-0.2-0.9-0.7-0.9-0.6 0.1-1.2 0.4-1.6 0.9-1 1-1.9 2.2-2.6 3.4-1.3 1.9-2.9 4.3-4.7 7.3s-4.1 6.6-7 11c-5.3 8.1-9.1 14.1-11.4 18.2-0.5 0.9-1.5 1.4-2.6 1.4h-3c-0.4 0-0.8-0.3-1.1-0.8-0.3-0.6-0.3-1.2-0.1-1.8l12.5-46.8c0.3-1.8 1.1-2.7 2.1-2.7h4.4c1.7 0 2.3 1 1.7 3l-7.5 25.9z"/><path d="m139.2 31.9c1.1 1.2 1.2 2.2 0.4 3.2l-1.7 2c-1.2 1.3-2.2 1.5-3.1 0.5l-1.1-1.2c-2.5-2.5-4.4-3.6-5.9-3.3-2.5 0.5-5.1 3.1-7.8 7.9-2.7 4.6-4.7 9.6-5.9 14.8-1.2 5.1-1.5 9.3-0.9 12.7 0.3 1 1 1.8 1.9 2.3 0.7 0.6 1.7 0.9 2.6 0.8 2.6-1.6 5-3.7 6.9-6.2 0.8-1 1.9-1.1 3.3-0.2l1.5 1c2.2 1.3 0.3 4.4-5.6 9.1-2.4 2.1-4.3 3.3-5.7 3.7-1.3 0.4-3.4-0.1-6.2-1.5s-4.5-2.8-5.1-4.2c-1.9-4.2-1.9-10.1-0.1-17.8s4.1-13.6 6.8-17.7c2.2-3.5 4.8-6.6 7.9-9.3 2.3-2 5.3-3 8.3-2.8 3.1 0.4 6.3 2.4 9.5 6.2"/><path d="m153.7 39.9c1.8-3.1 3.8-6 6-8.8 1.2-1.6 2.5-3.1 4.1-4.4 1.4-0.7 2.9-1 4.5-0.9h1c2 0 2.7 0.8 2.1 2.3-0.6 1.2-1.5 2.2-2.5 3-2 1.9-3.8 4-5.4 6.2-2.3 2.9-3.4 4.8-3.4 5.7 0.1 2 1.1 3.8 2.6 5 0.4 0.2 0.5 0.7 0.3 1.1s-0.6 0.7-1.1 0.8l-3.9 0.7c-0.9 0.2-1.8 0.1-2.5-0.3-0.6-0.4-1.6-2-3-4.7l-8 30.4c-0.3 1.4-1.7 2.4-3.1 2.2h-3c-1.9 0-2.7-0.8-2.3-2.3l12.5-47.7c0.3-1.3 1.5-2.2 2.9-2h3.2c0.6-0.1 1.3 0.1 1.8 0.5 0.3 0.3 0.4 0.9 0.2 1.7l-3 11.5z"/><path d="m172.5 64c-0.9 5.1 0 7.9 2.8 8.4 2.5-0.9 5.6-3.5 9.3-7.8 0.5-0.5 1.4-0.6 2-0.2l1.9 1.2c0.8 0.4 1.2 1.4 0.9 2.3-1.3 2.5-3.7 5.1-7.2 7.9s-6.3 4-8.5 3.6c-4.8-1.2-7.7-3.8-8.5-7.7-1-5.2-0.1-12.3 2.6-21.3s6.4-15.8 11.2-20.3c1.8-1.6 3.9-2.8 6.3-3.4 2.6-0.7 5.4-0.5 7.9 0.6 2.8 1.2 4.1 4.5 4.1 10s-2.4 10.7-7.2 15.6c-5 5.1-11 8.8-17.6 11.1m1.3-6.6c2.9-1.2 5.7-2.8 8.2-4.8 2.3-1.9 4.2-4.1 5.6-6.7 1.4-2.5 2.2-5.3 2.2-8.1s-0.8-4.2-2.4-4.2c-3.1 0-5.8 2.6-8.2 7.7-2.3 5.2-4.2 10.6-5.4 16.1"/><path d="m242.6 3-19.5 67.6c2.4-2 4.4-4.4 6.2-6.9 0.7-1.1 1.6-1.3 2.6-0.7l2.4 1.6c1.1 0.7 1.3 1.6 0.5 2.6-2.3 2.8-4.9 5.4-7.7 7.6-2.5 1.9-5.4 3.2-8.4 3.8-0.8 0.3-1.6-0.1-1.8-0.9 0-0.1 0-0.1-0.1-0.2l-2-5.7c-1.3 1.8-2.8 3.4-4.5 4.8-1.6 1.3-2.9 1.9-3.9 1.9h-0.2c-1.3 0-3.1-1.1-5.3-3.4-2-1.9-3.3-4.5-3.4-7.3-0.1-5.3 1.4-12.3 4.5-20.8s6-14.2 8.7-16.8c2.6-2.6 6.3-4 10-3.9 2.3 0 4.5 0.6 6.5 1.9l6.9-25.5c0.4-1.5 1.8-2.4 3.3-2.2h2.9c1.9-0.1 2.7 0.8 2.3 2.5m-17.1 31c-3.4-1.9-6.3-2-8.5-0.4-2.3 1.6-4.5 5.3-6.6 10.9-1.8 4.9-3.4 9.8-4.6 14.9-1 4.3-1.1 7.2-0.4 8.9s1.8 1.8 3.4 0.4c3.2-2 6.1-5.7 8.6-11.2 2.6-5.6 5.3-13.4 8.1-23.5"/><path d="m256.1 28.4-12.4 47.7c-0.3 1.4-1.6 2.4-3.1 2.2h-3c-1.9 0-2.7-0.8-2.3-2.4l12.5-47.7c0.3-1.3 1.5-2.2 2.9-2h3.4c0.6-0.1 1.3 0.1 1.8 0.5 0.3 0.2 0.3 0.8 0.2 1.7m-1.9-17.8h1c1.2 0.1 2.3 0.6 3.1 1.6 0.9 0.9 1.5 2.2 1.5 3.6 0 1.3-0.5 2.6-1.5 3.4-1 1-2.4 1.5-3.8 1.4h-0.8c-1.2 0-2.3-0.6-3.1-1.5-1.9-2-1.8-5.1 0.1-7 0.8-1 2.1-1.6 3.5-1.5"/><path d="m269.9 78.7c-2.3 0-4.6-0.7-6.6-2-0.5 1-1.6 1.6-2.7 1.6h-1.7c-2.4 0-3.4-1.1-3-3.3l18.8-72.3c0.3-1.4 1.6-2.4 3.1-2.2h2.3c1.9 0 2.6 0.8 2.2 2.3l-8.9 35 1.5-2.5c1.3-2.3 3-4.4 5-6.2 1.9-1.7 3.4-2.5 4.5-2.5h0.2c0.9 0.2 1.8 0.6 2.5 1.2 1.3 0.9 2.5 2.1 3.4 3.4 1.1 1.3 1.9 2.8 2.3 4.4 0.4 1.5 0.3 4.3-0.3 8.4-1.1 5.7-2.7 11.4-4.8 16.8-2.6 7.1-5.2 11.9-7.9 14.4-2.7 2.3-6.2 3.6-9.9 3.5m-5.2-7.5c3.3 2 6.2 2.1 8.6 0.4s4.8-5.7 7.1-11.8c1.9-4.7 3.3-9.5 4.4-14.5 0.5-2.3 0.8-4.7 0.8-7.1-0.1-1.2-0.8-2.2-1.9-2.7-1.1-0.6-3 0.6-5.7 3.5-3 3.4-5.3 7.4-6.9 11.6-2.4 6.4-4.5 12.9-6.3 19.4l-0.1 1.2z"/><path d="m294.5 63.4c0.3-9.1 2.6-18 6.9-26 4.3-8.2 9.7-12.2 16.4-12.1 3.4 0.2 6.4 2.1 8 5.2 1.4 2.2 2 6 1.8 11.4-0.2 9.9-3.1 19.7-8.3 28.1-3.7 6.3-8.6 9.4-14.7 9.1-2.3-0.1-4.5-1.2-6.1-2.9-2.9-2.6-4.2-6.9-4-12.8m17.6 4.1c4.6-7.4 7.1-16 7.3-24.7 0.1-4-0.1-6.7-0.6-8.1-0.4-1.3-1.6-2.2-3-2.1-1.7 0-3.2 0.8-4.2 2.2-1.5 1.9-2.7 3.9-3.7 6.2-3.1 6.7-4.8 14.1-4.9 21.5-0.1 6.2 0.9 9.4 3.2 9.6 1.9-0.1 3.9-1.6 5.9-4.6"/><path d="m323 75.7c8.3-10.1 14.5-17.9 18.6-23.6-1.7-7.2-3.7-14.6-6-22.2-0.9-2.5-0.3-3.8 1.6-3.8h2.8c1.4 0 2.7 1 2.9 2.4 1.8 6.3 3.4 12.1 4.6 17.2 3-4.4 6.8-10.5 11.4-18.4 0.6-0.9 1.7-1.4 2.8-1.3h3.5c1.8 0 2 1.2 0.5 3.7-5 8.3-10.4 16.4-16.2 24.2 1.6 7 3 14.3 4.2 22.1 0.2 1.4-0.4 2.1-1.6 2.2l-3.1 0.3c-0.6 0.2-1.3 0-1.8-0.4-0.5-0.9-0.8-1.8-0.9-2.8-0.7-4.7-1.6-9.5-2.7-14.6l-9.4 11.7-2.6 3.3-1 1.2c-0.2 0.2-0.4 0.4-0.6 0.5l-0.7 0.3c-0.5 0.3-1.1 0.4-1.6 0.4h-2.9c-0.8 0.1-1.5-0.2-1.9-0.9-0.5-0.4-0.4-1 0.1-1.5"/><path class="st0" d="m388.5 5.5-12.6 1.7c-0.1 0-0.2 0.1-0.2 0.2l-0.1 8.8c-0.2-0.1-0.5-0.1-0.7-0.1-1.6 0-2.9 1.3-2.9 2.9s1.3 3 2.9 3 2.9-1.3 2.9-2.9l0.1-8.2 8.5-1.1v4.7c-0.2-0.1-0.5-0.1-0.7-0.1-1.6 0-2.9 1.3-2.9 2.9s1.3 2.9 2.9 2.9 2.9-1.3 2.9-2.9l0.1-11.7c0.1 0.1 0 0-0.2-0.1 0.1 0.1 0 0.1 0 0"/><path class="st1" d="m404.8 0.5c-0.1 0-0.1-0.1-0.2-0.1l-8.5 1.2c-0.1 0-0.2 0.1-0.2 0.2v5.9h-0.4c-1.1 0-2.1 0.9-2.1 2.1s0.9 2.1 2.1 2.1c1.1 0 2-0.9 2.1-2.1v-5.5l5.6-0.7v3h-0.4c-1.1 0-2.1 0.9-2.1 2.1s0.9 2.1 2.1 2.1c1.1 0 2-0.9 2.1-2v-7.9c0-0.1 0-0.1-0.1-0.2v-0.2z"/></svg>',
    "\n      \t\t\t<br>\n      \t\t\t<hr><br>\n      \t\t\t<span class='modders-info'>\n\t            \t",
    "VjaIW",
    "<b>Music</b>: ",
    "ipc",
    "find-next-bonus",
    "unfroze",
    " isfeatured",
    "MKWdt",
    "4_tabla",
    ".img-box",
    "0_polo-ld.png",
    "video",
    "0 octet",
    "writeUserFile",
    "App Cordova detected, should run out of http protocol",
    "sound/mp3/",
    "fRBRA",
    "YAeyv",
    "#ffca06",
    "skipintro",
    "VMQBB",
    "--fullfill-padding : ",
    "The Sailor",
    "QoEPR",
    "only screen and (min--moz-device-pixel-ratio: 1.3), only screen and (-o-min-device-pixel-ratio: 2.6/2), only screen and (-webkit-min-device-pixel-ratio: 1.3), only screen  and (min-device-pixel-ratio: 1.3), only screen and (min-resolution: 1.3dppx)",
    "jFggy",
    "18_mind",
    "svg use",
    "cBUnL",
    "canPlayType",
    "pointerleave",
    "deviceready",
    "gETsZ",
    "animate",
    "pop.dontUseName",
    ".poplist .tab",
    "18_jogg_d",
    "Alpha",
    "%'></div>",
    "nbview",
    "open close",
    "activeElement",
    "qSMyE",
    "https://play.google.com/store/apps/details?id=com.sofarsogood.incredibox",
    "apply",
    ";\n\t\t\t--col2 : ",
    "#pop-follow .bt.color-youtube",
    "MpqlV",
    "design",
    "hitTestPicto",
    " isseries",
    "bonus/",
    "osx",
    "hasBeenFound",
    "v2-b1-satisfy",
    "iWUcR",
    "hitzone",
    ".text",
    "dKdvI",
    "KqiNG",
    "xnHLA",
    "HTTP error ",
    "filter-best",
    "from",
    "es-",
    "v1-b1-choir",
    "SxcGs",
    "ERZfd",
    "xNipw",
    ".bck-box .icn-box",
    "image/game-front-bot.png",
    '<div class="bt bt-light" id="bt-mini',
    "toClick",
    "substring",
    "19_tellme",
    "oWIfv",
    "cCDNW",
    "padStart",
    "obj",
    "animateClose",
    "rtXBC",
    "pause",
    "mix",
    "gFnnW",
    "2_pouin",
    "bottom",
    "/icon-ld",
    "#bt-record",
    "zFzQa",
    "-cn",
    "\n            </div>\n            ",
    "cWCWj",
    "#box-top",
    "TkURW",
    "IPC read",
    "coeur2_cougou",
    ".pagebox#box-",
    "v2-b3-world",
    "WYpzR",
    "v4-b3-eagle",
    "iPad",
    "EZAhF",
    "colBck",
    "\t\t<action>\n",
    "tOyNP",
    "removePolo",
    "getFile",
    "&body=",
    "WwbqY",
    "tNasz",
    "</div><div class='bck'><svg class='svg-box'><use xlink:href='#ic-like'></use></svg></div></div>",
    "18_get",
    "oCdZh",
    "FEmPD",
    "\n\t\t\t\t<div class='title'>",
    "2014",
    "BQqXg",
    "#143C46",
    "zWsOi",
    "mod/share/",
    "fflag fflag-",
    "touchMove",
    "clEfk",
    "getDirectory",
    "seeking",
    "' waiting='true'/>\n",
    "#bt-open-settings",
    "mouseleave",
    "tuto4",
    "Follow",
    "txt.time.tDay.other",
    "As a modder, you can import a local mod to test it before submit it to us",
    "pop.dragDropText",
    "bLPuW",
    "#mixlist .tab-filter #bt-title .txt",
    "replay",
    "stopHiddingYourself",
    "white",
    "#ic-trophy",
    "NkNBJ",
    "checkCode",
    "gameBck",
    "NbLNH",
    "i18n",
    "TIhjr",
    "suspend",
    "slideDown",
    "vol",
    "video/webm",
    "JBLLd",
    "LYsVU",
    "avtOS",
    "pwa",
    "arrowdown",
    "Sftgx",
    "#pop-info .tab#tab-merch .txt",
    "adKBO",
    ".pop",
    "txt.selectVersion",
    "twitter",
    "XXpnp",
    "maxRandomY",
    "</div></div><div class='hitzone'></div></a>\n\t\t\t\t<div class='spinner-box spin'><svg class='svg-box col-version'><use xlink:href='#ic-loader'></use></svg></div>\n\t\t\t</div>",
    "form #input-search",
    "effet1_long",
    "NglKj",
    "hideBck",
    "#bt-home",
    "getMonth",
    "xmlOpen",
    "PFBCg",
    "ecrLD",
    "buffer",
    "#app-incredibox",
    "animeData",
    " isprivate",
    "bonus_kofitez",
    "bt-lang-",
    ".bck svg",
    "usedTouchEnd",
    "9_souffle",
    "#5f5f5f",
    "<div class='boxstat liked'><div class='txt'>",
    "1260944UdbWKm",
    "wvFqR",
    "svg",
    "#pop-language .box-lang .bt-soft#bt-lang-",
    "pFjZw",
    "aspire",
    "HQbfC",
    "CJAoD",
    "20_make",
    "zngyq",
    "user-lang",
    ".box-loader .zone",
    "#box-video .video#video",
    "startsWith",
    "<div class='bt bt-haut save'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-edit'></use></svg></div><div class='txt'>",
    "#373737",
    "getElementById",
    "bt.close",
    "#page-splash .bt",
    "https://twitter.com/incredibox_",
    "init",
    "inprogress",
    "deleteMix",
    "txt.inputName",
    "param-safe",
    "removeItem",
    "cQEbE",
    "ZcaGW",
    "stats",
    "#pop-param .box-tab .tab",
    "12_guit",
    "getDate",
    "10_string",
    "reinit",
    ".box-bt .bt",
    ".zone[data-polo-id='",
    "Chegou",
    "<div class='bt bt-round bt-big deletemodbox'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-mod-delete'></use></svg></div><div class='hitzone'></div></div>",
    "native.keyboardshow",
    "addEventListener",
    "11_citar",
    "bt.sure",
    "puDyp",
    "1_kick",
    "clickLeft",
    '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m52.1 28.64c-2.59-4.15-7.97-8.13-7.97-8.13s.59-2.22.44-2.88c-.09-.36-1.13-.93-1.13-.93s-1.08-.49-1.42-.34c-.63.28-2.03 2.09-2.03 2.09s-6.42-1.88-11.29-1.42c-4.88.45-10.79 3.01-10.79 3.01s-1.59 3.22-1.79 3.61c1.28 1.53 5.55 4.32 6.24 4.74.78-1.1 2.09-2.66 2.52-3.02.72-.6 1.31-.65 2-.2.9.59-.13 2.8-1.44 5.11 1.94 1.27 5.75 3.25 7.03 3.89 1.1-2.22 2.78-4.64 4.26-3.91s.56 3.54-.53 5.76c1.28.63 5.17 2.46 7.35 3.24 1.05-2.44 2.19-4.6 3.19-4.24.78.28 1.1.78 1.05 1.71-.03.56-.47 2.55-.88 3.84.76.3 5.56 2.01 7.55 2.1.2-.4 1.79-3.61 1.79-3.61s-1.55-6.26-4.14-10.41z"/><path fill="#ffffff" d="m19.81 45.46h16.5v4.5h-16.5z" transform="matrix(.44416612 -.89594445 .89594445 .44416612 -27.15 51.67)"/></svg>',
    "mWtdB",
    "#mixlist .tab#tab-top50 .txt",
    "RCZNS",
    "FEEYw",
    ".pagebox#box-modio .tab-filter #bt-filter-best",
    "effect5_oua",
    "#pop-info #pop-follow #bt-rating .txt",
    "pop.noCoServerText",
    "vwJGI",
    "crew",
    "Tzzjx",
    "dTnva",
    "rLhta",
    "txt.inputEmailRecipient",
    "$btcSolo",
    "cancel",
    "8_teung",
    "popup-mixlist-prez",
    "gjyQJ",
    "tvWHk",
    "onDrag",
    "\\s*\\.[a-zA-Z]+\\s*\\([^;]*?\\);?|",
    "voice5_teylo",
    "iNXec",
    "experienceTweenUpHide",
    '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m51.39 25.73c1.77-3.71 1.13-8.29-1.95-11.37-3.07-3.08-7.65-3.72-11.37-1.95.64 3.18 2.19 6.21 4.65 8.67s5.49 4.01 8.67 4.65z"/><path fill="#ffffff" d="m48.87 29.02c-3.42-.55-6.7-2.12-9.33-4.76-2.63-2.63-4.21-5.92-4.76-9.33-3.37 3.93-3.21 9.85.51 13.57s9.64 3.89 13.57.51z"/><path fill="#ffffff" d="m52.91 54.15c-1.5-6.44-7.38-8.8-12.2-8.27-3.58.39-5.96 2.02-8.27 3.6-2.47 1.69-4.8 3.28-8.72 3.28-1.8 0-3.42-.98-4.03-2.45-.69-1.66.03-3.68 2.03-5.68l.06-.06c.43.37.86.71 1.15.89.62.38 1.42.32 1.99-.13l12.63-10.24c-1.98-.7-3.85-1.82-5.43-3.4s-2.71-3.45-3.4-5.43l-10.24 12.63c-.45.57-.52 1.37-.13 1.99.18.29.52.72.89 1.15l-.06.06c-3.05 3.05-4.08 6.55-2.81 9.6 1.16 2.79 4.11 4.67 7.35 4.67 5.04 0 8.08-2.08 10.75-3.91 2.12-1.45 3.94-2.7 6.63-2.99 2.35-.26 7.14.56 8.3 5.51.19.83.93 1.39 1.75 1.39.14 0 .27-.02.41-.05.97-.23 1.57-1.19 1.34-2.16z"/></svg>',
    "20_lil_blaze",
    "constructor",
    "$svg",
    "19_haha",
    "last",
    "#home #load-box #load-bar",
    "</div>\n\t\t\t<div class='content'>\n\t\t\t\t<form action='javascript:void(0)' method='post' target='_self' autocomplete='off'>\n\t\t\t\t\t<div class='formzone'>\n\t\t\t\t\t\t<div class='formline ic-name'><div class='icn-box'><svg class='svg-box'><use xlink:href='#ic-user'></use></svg></div><input type='text' id='input-name' placeholder='",
    "bqdnD",
    "<div class='bt with-icn' id='bt-getapp'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-download'></use></svg><div class='txt'>Get the app</div></div><div class='hitzone'></div></div>",
    "PLkXD",
    "thumb_320x180",
    "JxdXH",
    "pointermove",
    "zTDrQ",
    "IprlX",
    "normal",
    "</div>\n\t\t\t\t<div class='text'>_ _ _ _</div>\n\t\t\t\t<div class='content'>\n\t\t\t\t\t<div class='bt bt-round bt-soft bt-number'><div class='bck'><div class='txt'>1</div></div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt bt-round bt-soft bt-number'><div class='bck'><div class='txt'>2</div></div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt bt-round bt-soft bt-number'><div class='bck'><div class='txt'>3</div></div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt bt-round bt-soft bt-number'><div class='bck'><div class='txt'>4</div></div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt bt-round bt-soft bt-number'><div class='bck'><div class='txt'>5</div></div><div class='hitzone'></div></div><br>\n\t\t\t\t\t<div class='bt bt-round bt-soft bt-number'><div class='bck'><div class='txt'>6</div></div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt bt-round bt-soft bt-number'><div class='bck'><div class='txt'>7</div></div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt bt-round bt-soft bt-number'><div class='bck'><div class='txt'>8</div></div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt bt-round bt-soft bt-number'><div class='bck'><div class='txt'>9</div></div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt bt-round bt-soft bt-number'><div class='bck'><div class='txt'>0</div></div><div class='hitzone'></div></div><br>\n\t\t\t\t\t<br>\n\t\t\t\t\t<div class='bt bt-light' id='bt-valid-code'><div class='bck'><div class='txt'>",
    "get-full-app-browser",
    "wmvAr",
    "radius",
    "audio",
    "bonus-playing",
    "Felicidade",
    "let tmpvar = {};",
    "show mini info success action action-back no-action",
    "pop.shareClipboard",
    "rebond",
    ".tab.active",
    "melo1_tuu",
    "bonus-unlocked",
    "webkitTransitionEnd",
    "oncontextmenu",
    "devicePixelRatio",
    "bt-",
    "</div>\n\t\t\t<div class='content'>\n\t\t\t\t<div class='box-bt'>\n\t\t\t\t\t<div class='bt bt-haut mail'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-mail'></use></svg></div><div class='txt'>Mail</div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt bt-haut color-facebook'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-facebook'></use></svg></div><div class='txt'>Facebook</div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt bt-haut color-twitter color'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-twitter'></use></svg></div><div class='txt'>Twitter</div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt bt-haut link color'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-link'></use></svg></div><div class='txt'>",
    ".dj .box-flag",
    "djName",
    "visit_mixlist",
    "PointerEvent",
    "<div class='bt-store' id='bt-getapp'><div class='bck playstore'></div></div>",
    "/pwa",
    "IppRH",
  ];
  a4 = function () {
    return VV;
  };
  return a4();
}
var nI = window.electron && window.electron.vars.isFullScreenable,
  nJ = window.electron && window.electron.vars.isMinimizable;
function nK() {
  var JP = yB,
    a6 = {
      CFLkt: "bt.quitApp",
      rmkZq: function (a7, a8) {
        return a7 === a8;
      },
      NSlHM: "#bt-exit-fullscreen",
      NpMFc: ".bt",
    };
  oX.open({
    name: "menu-exit",
    icntype: "action",
    content: function () {
      var JQ = JP,
        a7 = nL() ? lN("bt.fullscreenOff") : lN("bt.fullscreenOn"),
        a8 =
          "\n\t\t\t\t<div class='title'>Menu</div>\n\t\t\t\t<div class='content'>";
      return (
        nI &&
          (a8 +=
            '<div class="bt bt-light" id="bt-exit-fullscreen"><div class="bck"><div class="txt">' +
            a7 +
            '</div></div><div class="hitzone"></div></div>'),
        nJ &&
          (a8 +=
            '<div class="bt bt-light" id="bt-minimize"><div class="bck"><div class="txt">' +
            lN("bt.minimizeWindow") +
            '</div></div><div class="hitzone"></div></div>'),
        (a8 +=
          '<div class="bt bt-light" id="bt-open-settings"><div class="bck"><div class="txt">' +
          lN("bt.param") +
          '</div></div><div class="hitzone"></div></div>'),
        (window.cordova || window.electron) &&
          (a8 +=
            '<div class="bt bt-light" id="bt-exit-app"><div class="bck"><div class="txt">' +
            lN(a6.CFLkt) +
            '</div></div><div class="hitzone"></div></div>'),
        (a8 += "</div>")
      );
    },
    onBoxOpenEnd: function () {
      var JR = JP;
      a6.rmkZq("iXGXE", "iXGXE")
        ? (nI && oX.$popup.find(a6.NSlHM).on(j8.down, nM),
          nJ && oX.$popup.find("#bt-minimize").on(j8.down, nN),
          (window.cordova || window.electron) &&
            oX.$popup.find("#bt-exit-app").on(j8.down, nO),
          oX.$popup.find("#bt-open-settings").on(j8.down, nP),
          oX.$icon.on(j8.down, oX.close))
        : a8.open(a9);
    },
    onBoxCloseStart: function () {
      var JS = JP;
      oX.$icon.off();
      oX.$popup.find(a6.NpMFc).off();
    },
  });
}
function nL() {}
function nM(a6) {}
function nN(a6) {}
function nO(a6) {
  var JT = yB,
    a7 = {
      vPYvf: function (a8, a9) {
        return a8(a9);
      },
    };
  hz(a6) && a6.preventDefault();
  window.electron
    ? electron.ipc.close()
    : window.cordova &&
      oW.open(
        lN("txt.quitAppConfirm"),
        "",
        [lN("bt.yes"), lN("bt.no")],
        [
          () => {
            var JU = JT;
            navigator.app.exitApp();
          },
        ],
      );
  oX.close();
}
function nP() {
  var JV = yB;
  oX.close();
  oZ.isOpen() && oZ.close();
  kH();
}
var nQ,
  nR,
  nS,
  nT,
  nU,
  nV,
  nW,
  nX,
  nY,
  nZ,
  o0,
  o1,
  o2,
  o3,
  o4,
  o5,
  o6,
  o7,
  o8,
  o9,
  ob,
  og,
  oh,
  oj,
  ok,
  oq,
  ov,
  ow,
  ox,
  oy,
  oz,
  oA,
  oB,
  oC,
  oD,
  oE,
  oF,
  oG,
  oH,
  oI,
  oJ,
  oK,
  oL,
  oM,
  oN,
  oO,
  oP,
  oQ,
  oR,
  oS,
  oT,
  oU,
  oV,
  oW,
  oX,
  oY,
  oZ,
  p0,
  p1,
  p2 = false;
document.addEventListener(
  window.cordova ? "deviceready" : "DOMContentLoaded",
  p3,
  false,
);
async function p3() {
  var JW = yB;
  nR = new mx();
  nQ = new my();
  pB = new mz();
  await jD();
  jA();
  y9();
  lG();
  iB();
  pB.tryConnectDB();
  $(document).ready(function () {
    j7 && iD ? gx("appIsReady") : p4();
  });
}
function p4() {
  var JX = yB,
    a6 = {
      ZVmzy: "reload",
      kLoPk: ".box-popup#pop-menu-exit",
    };
  nS = $("body");
  oX = new kq(a6.kLoPk);
  oW = new kk("#pop-dialog");
  oY = new kq(".box-popup#pop-popup");
  if ("ok" != jS())
    return (
      p9(),
      kB({
        error: jS(),
        action: "kill",
      }),
      false
    );
  lK({
    cbck: function () {
      iR ? mw(p5) : p5();
    },
    fail: function () {
      var JY = JX;
      p9();
      kB({
        error: "no language found",
        action: a6.ZVmzy,
      });
    },
  });
}
function p5() {
  var JZ = yB,
    a6 = {
      OVVfA: function (a7) {
        return a7();
      },
      yJSUo: function (a7) {
        return a7();
      },
    };
  p2 && (gg(), jB(), jC(), iR && yg());
  p8();
  kh();
  mN();
  n3();
  kx();
  lJ();
  vR();
  p6();
}
function p6() {
  var K0 = yB,
    a6 = {
      EtRZz: function (a7) {
        return a7();
      },
    };
  p2 ? pO() : pg();
}
function p7() {
  var K1 = yB,
    a6 = {
      xxAQu: "HydhQ",
      bhLsN: function (a9) {
        return a9();
      },
      xQKLa: ".box-popup#pop-switch #icon",
      lsAMz: "open clicked",
    },
    a7 = $(this).attr("id").split("icon").join(""),
    a8 = "app." + iC + "?v=" + a7 + window.location.search.replace("?", "&");
  if (j2 && 9 != parseInt(a7)) ky();
  else
    a7 != pF &&
      ("CSvGQ" === "CSvGQ"
        ? (tk(),
          p2 && $(a6.xQKLa + pF).addClass("close"),
          $(this)
            .addClass(a6.lsAMz)
            .one(iF, function () {
              var K2 = K1,
                a9 = {
                  PfulK: "GET",
                };
              hE(nX, "fadeIn", "opacity", function () {
                var K3 = K2;
                if ("tzyHG" === a6.xxAQu) {
                  var ag = new ay();
                  ag.onload = function () {
                    var K4 = K3;
                    const aV = this.response,
                      aW = new ag([aV], {
                        type: "video/" + aM,
                      }),
                      aX = aN.createObjectURL(aW);
                    aO(aP, aQ, aX, aR);
                  };
                  ag.onerror = function () {
                    var K5 = K3;
                    ag.push("XHR " + aM);
                    aN(aO);
                  };
                  ag.open(a9.PfulK, aK);
                  ag.responseType = "blob";
                  ag.send();
                } else gH(a8);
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
function p8() {
  var K6 = yB,
    a6 = {
      htNby: function (a7, a8) {
        return a7 < a8;
      },
      HcZld: function (a7, a8) {
        return a7 - a8;
      },
      ARwIq: function (a7, a8) {
        return a7(a8);
      },
      cqsXP: "body",
      bmIec: function (a7, a8) {
        return a7(a8);
      },
      EZAhF: function (a7, a8) {
        return a7(a8);
      },
      csnER: "#home #load-box",
      WwXmF: "#home #home-bt-play",
      bLPuW: function (a7, a8) {
        return a7(a8);
      },
      yzbFj: function (a7, a8) {
        return a7(a8);
      },
      ATSLS: "#bt-tool .bck",
      EGWCI: function (a7, a8) {
        return a7(a8);
      },
      xKWLk: "#box-stage",
      EdgpR: "#watch-info",
      eFoMj: function (a7, a8) {
        return a7(a8);
      },
    };
  nS = $(a6.cqsXP);
  nX = $("#fade-all");
  nV = $("#lock-all").on(j8.down, hH);
  nU = $("#bck-global");
  oq = $("#home-bt-info");
  ov = $("#home-bt-param");
  ox = $("#home-bt-modcredit");
  oy = $("#home-bt-modshare");
  oz = $("#home-bt-fs");
  ow = new mF($("#home-bt-modlist"));
  (o0 = $("#modlist")).isOpen = function () {
    var K7 = K6;
    return o0.hasClass("show");
  };
  p2 &&
    ((nT = $("#app-incredibox")),
    (nW = $("#lock-pause").on(j8.down, function (a7) {
      var K8 = K6;
      a7.preventDefault();
      a6.htNby(
        a6.HcZld(a7.pageY, nT[0].getBoundingClientRect().y),
        0.7 * nT[0].getBoundingClientRect().height,
      ) && gq(rB);
    })),
    ((nZ = $("#mixlist")).isOpen = function () {
      var K9 = K6;
      return nZ.hasClass("show");
    }),
    (o3 = $("#tab-latest")),
    (o4 = $("#tab-top50")),
    (o5 = $("#tab-search")),
    (o6 = $("#tab-mixlist")),
    (o7 = $("#home")),
    (oA = $("#home #img-bck")),
    (o8 = $("#home #box-version")),
    (o9 = $("#home #box-title")),
    (ob = $(a6.csnER)),
    (og = $("#home #load-box #load-bar")),
    (oh = new mF($(a6.WwXmF))),
    (oj = new mF($("#home #home-bt-list"))),
    (ok = $("#home #home-bt-switch")),
    (oK = $("#box-bt")),
    (oL = $("#bt-back")),
    ((oJ = $("#bt-tool")).$bck = $(a6.ATSLS)),
    (oJ.$svg = oJ.$bck.find("svg use")),
    (oJ.bounce = function () {
      var Kb = K6;
      this.addClass("animateBounce").one(iF, function (a7) {
        var Kg = Kb;
        $(a7.target).removeClass("animateBounce");
      });
    }),
    (oR = $("#bt-stop")),
    (oT = $("#bt-random")),
    (oS = $("#bt-record")),
    (oM = $("#bt-home")),
    (oP = $("#bt-help")),
    (oQ = $("#bt-switch")),
    (oU = $("#bt-clock")),
    (oV = $("#cnt-record")),
    (oN = $("#bt-save")),
    (oO = $("#bt-like")),
    (oB = $(a6.xKWLk)),
    (oC = $("#box-video")),
    (oD = $("#fade-video")),
    (oE = $("#box-top")),
    (oF = $("#box-bt-bonus")),
    (oG = $("#box-bottom")),
    (oH = $("#box-picto")),
    (oI = $("#box-loader-polo")),
    ((nY = $(a6.EdgpR)).$title = $("#watch-info .title")),
    (nY.$dj = $("#watch-info .dj")),
    (nY.$name = $("#watch-info .name")),
    (nY.$dedi = $("#watch-info .dedi")),
    (nY.$date = $("#watch-info .date")),
    (p1 = new kq(".box-popup#pop-switch")),
    $(".box-popup#pop-switch #icon" + pF).addClass("open"),
    $(".box-popup#pop-switch .vicon").on(j8.up, p7));
}
function p9() {
  var Kh = yB;
  (nX = hy(nX) ? $("#fade-all") : nX).hasClass("fadeIn") &&
    nX.removeClass("fadeIn");
}
function pb() {
  var Kj = yB;
  p2 ? (pL && pM && !pN ? sE() : gH("index.html?back=1")) : nO();
}
function pg() {
  var Kk = yB,
    a6 = {
      VWyvO: "opacity",
    };
  window.electron && electron.ipc.clearCache();
  nR.sync(nQ.manageMixAtLaunch);
  hF($("#fade-all"), "fadeIn", a6.VWyvO, function () {
    var Km = Kk;
    window.cordova && $("#fade-all").removeClass("white");
  });
  if (gP("skipintro")) {
    pj();
    pk();
  } else
    pv(function () {
      setTimeout(ph, 1750);
    });
}
function ph() {
  var Kq = yB,
    a6 = {
      blyTp: function (ab, ag) {
        return ab(ag);
      },
      AaSOm: function (ab, ag) {
        return ab(ag);
      },
      TlLek: "#page-splash #sp-baseline",
    };
  var a9 = {
    gkIMF: function (ab, ag) {
      var Kw = Kq;
      return ab(ag);
    },
    cRAqm: "headphoneTweenUpHide",
  };
  $("#page-splash #sp-title").addClass("titleTweenUp");
  $(a6.TlLek).addClass("baselineTweenUp");
  $("#page-splash #sp-experience")
    .html(lN("txt.useHeadphones"))
    .addClass("experienceTweenUp");
  $("#page-splash #sp-headphone").addClass("headphoneTweenUp");
  setTimeout(function () {
    var Kv = Kq;
    a9.gkIMF($, "#page-splash #sp-title").addClass("titleTweenUpHide");
    $("#page-splash #sp-experience").addClass("experienceTweenUpHide");
    $("#page-splash #sp-choose")
      .html(lN("txt.selectVersion"))
      .addClass("chooseTweenUp");
    $("#page-splash #sp-headphone").addClass(a9.cRAqm).one(iF, pk);
  }, 2500);
}
function pj() {
  var Kx = yB,
    a6 = {
      vrTEt: function (a7, a8) {
        return a7(a8);
      },
      AbgnR: "txt.selectVersion",
      FKWjT: "#page-splash #sp-headphone",
    };
  $("#page-splash #sp-title").hide();
  $("#page-splash #sp-baseline").hide();
  $("#page-splash #sp-experience").hide();
  $("#page-splash #sp-choose").html(lN(a6.AbgnR)).addClass("chooseTweenUp");
  $(a6.FKWjT).hide();
}
function pk() {
  var Ky = yB;
  oq.on(j8.down, kG).addClass("animate");
  ov.on(j8.down, kH).addClass("animate");
  oz.on(j8.down, function () {
    var Kz = Ky;
    gx("openFullscreen");
  }).addClass("animate");
  ow.on(j8.down, function (a6) {
    tk();
    ow.addSpinner();
    q2();
  }).addClass("animate");
  $("#page-splash").addClass("enabled");
  $("#page-splash #sp-select .vicon").addClass("iconTweenUp").on(j8.up, p7);
}
var pq = false;
function pv(a6) {
  var KA = yB,
    a7 = {
      ptuLb: function (ak, aq) {
        return ak == aq;
      },
      iVfAu: function (ak, aq) {
        return ak(aq);
      },
      CupHk: function (ak, aq) {
        return ak >= aq;
      },
    },
    a8,
    a9 = 0;
  if (
    (window.cordova || window.electron) &&
    iU &&
    !n5() &&
    "steam" != iL.store
  ) {
    hy(nQ.getItem("ratemsg")) && nQ.setItem("ratemsg", "true:0");
    if (!hy((a8 = nQ.getItem("ratemsg")))) {
      var ag = String(a8).split(":"),
        ah = Boolean("true" == ag[0]);
      a9 = Number(ag[1]);
      if (ah) {
        if (a7.CupHk(++a9, 5)) {
          pq = true;
          oW.open(
            lN("pop.rateText"),
            lN("pop.rateTitle"),
            [lN("bt.nope"), lN("bt.later"), lN("bt.sure")],
            [
              function () {
                aj(1);
              },
              function () {
                aj(2);
              },
              function () {
                aj(3);
              },
            ],
          );
        } else nQ.setItem("ratemsg", "true:" + String(a9));
      }
    }
    pq || a6();
  } else a6();
  function aj(ak) {
    var KB = KA;
    if (a7.ptuLb(1, ak)) nQ.setItem("ratemsg", "false:0");
    else {
      if (2 == ak) nQ.removeItem("ratemsg");
      else {
        nQ.removeItem("ratemsg");
        gK(j9 || (window.electron && jg) ? iL.storeRateURL : iL.storeURL);
      }
    }
    oW.close();
    a6();
  }
}
function pw() {
  var KC = yB;
  nQ.setItem("ratemsg", "true:0");
}
var px,
  py,
  pz,
  pA,
  pB,
  pC = gP("mix"),
  pD = !!pC,
  pE = iQ ? 111 : gP("v"),
  pF = hy(pE) || isNaN(pE) ? 0 : Number(pE),
  pG = false,
  pH = false,
  pI = false,
  pJ = false,
  pL = false,
  pM = false,
  pN = false;
function pO() {
  var KD = yB;
  var a8 = {
    wqfsr: function (a9) {
      return a9();
    },
  };
  jX();
  tQ();
  mX();
  y5();
  pA = $("#cnv-stage")[0].getContext("2d");
  tH();
  tP();
  if (tS()) return false;
  o7.addClass("animate");
  o7[0].onanimationend = () => {
    var KF = KD;
    o7.removeClass("animate");
  };
  if (iJ) return (nX.empty(), pW(), false);
  hF(nX, "fadeIn", "opacity", function () {
    var KE = KD;
    nX.empty();
    if (pD) pV();
    else {
      uO();
      pW();
    }
  });
}
var pP,
  pQ,
  pR = false,
  pS = false;
function pT() {}
function pU(a6) {
  pR = true;
  uK = a6;
}
function pV() {
  var KG = yB,
    a6 = {
      TGXYf: function (a7) {
        return a7();
      },
    };
  pR
    ? (uK.dedi &&
        "" != uK.dedi &&
        ($("#home #home-dedicated").html(
          lN("txt.dedicatedTo").replace("%{name}", uK.dedi),
        ),
        $("#home #home-dedicated").addClass("animate")),
      nX.removeClass("fadeIn"),
      !hy(uK) && (xW(), pX()))
    : ((pS = true), j7 || pT());
}
function pW() {
  var KH = yB,
    a6 = {
      XBedX: function (a7, a8) {
        return a7(a8);
      },
      FKXcX: "animate",
    };
  tq();
  jU();
  nX.removeClass("fadeIn");
  o9.addClass("animate");
  o8.addClass("animate");
  pD && j1 && (pH = true);
  !pH &&
    ((pH = true),
    pG ? q0() : pX(),
    ok
      .on(j8.down, function (a7) {
        gq(kI);
      })
      .addClass("animate"),
    oq
      .on(j8.down, function (a7) {
        a7.preventDefault();
        gq(kG);
      })
      .addClass("animate"),
    ov
      .on(j8.down, function (a7) {
        var KI = KH;
        a7.preventDefault();
        gq(kH);
      })
      .addClass("animate"),
    oz
      .on(j8.down, function (a7) {
        var KJ = KH;
        a7.preventDefault();
        gx("openFullscreen");
      })
      .addClass(a6.FKXcX),
    ow
      .on(j8.down, function (a7) {
        var KK = KH;
        tk();
        ow.addSpinner();
        q2();
      })
      .addClass("animate"),
    iR &&
      (ox
        .on(j8.down, function (a7) {
          var KL = KH;
          a7.preventDefault();
          gq(kE);
        })
        .addClass("animate"),
      iQ || o8.on(j8.down, wH)));
}
function pX() {
  var KM = yB;
  ob.addClass("animate");
  m2();
}
function pY() {
  var KN = yB,
    a6 = {
      xXCSC: function (a7, a8) {
        return a7 - a8;
      },
      iaqvg: "animate",
      FyhNA: function (a7) {
        return a7();
      },
    };
  ob.removeClass(a6.iaqvg);
  pD
    ? j1
      ? gx("replayIsReady", {
          func: function () {
            pM
              ? rB()
              : tO(function () {
                  var KP = a5,
                    a7 = {
                      CxQmD: function (a8, a9) {
                        return a8 + a9;
                      },
                      Cplmu: function (a8, a9) {
                        var KO = a5;
                        return a6.xXCSC(a8, a9);
                      },
                      prPMa: function (a8, a9) {
                        return a8 + a9;
                      },
                      tNasz: function (a8, a9) {
                        return a8 + a9;
                      },
                      mpqKw: "' mute='",
                      kjVLL: "' playing='true'/>\n",
                    };
                  xJ(uK);
                });
          },
        })
      : pZ()
    : q0(true);
}
function pZ() {
  var KQ = yB,
    a6 = {
      rVLBY: function (a8, a9) {
        return a8(a9);
      },
    };
  oh.on(j8.down, function () {
    var KR = KQ;
    oh.addSpinner();
    tO(function () {
      var KS = KR;
      xJ(uK);
      gx("replayStart", uK);
    });
  });
  oh.addClass("animate");
  var a7 = 0;
  nS.on(j8.down, function (a8) {
    var KT = KQ,
      a9 = {
        dlYun: function (ab) {
          return ab();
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
      : (a7 = window.top.scrollY);
  });
  nS.on(j8.up, function (a8) {
    var KU = KQ;
    window.top.scrollY == a7 && pM && rB();
  });
  nW.off();
}
function q0(a6) {
  var KV = yB;
  oh.addClass("animate");
  oj.addClass("animate");
  oh.on(j8.down, function () {
    var KW = KV;
    tk();
    oh.addSpinner();
    tO(q3);
  });
  oj.on(j8.down, function () {
    var KX = KV;
    tk();
    oj.addSpinner();
    tO(q1);
  });
  iJ && o7.is(":visible") && q3();
}
function q1() {
  var KY = yB;
  tk();
  TweenMax.delayedCall(0.5, function () {
    tq();
    uP();
  });
}
function q2() {
  var KZ = yB;
  vW(iQ ? "modbox" : "modio");
}
function q3() {
  var L0 = yB,
    a6 = {
      PYfDZ: function (a7, a8) {
        return a7(a8);
      },
    };
  j1 && !pD && gx("clickBtPlay");
  hE(nX, "fadeIn", "opacity", function () {
    var L1 = L0;
    y6("start", "new-game", q4);
  });
}
function q4() {
  var L2 = yB,
    a6 = {
      HhmUx: "fadeIn",
    };
  tk();
  jT();
  tR();
  pJ = false;
  pL = true;
  o7.hide();
  nT.addClass("show");
  document.body.classList.remove("darkback");
  oh.removeSpinner();
  rU.start();
  pI ? (xE(), qZ(true)) : (rQ(oF), rQ(oH), rQ(oI), qY());
  hF(nX, a6.HhmUx, "opacity", q7);
}
function q5(a6) {
  var L3 = yB;
  tk();
  pJ = true;
  tY();
  hE(nX, "fadeIn", "opacity", function () {
    q6();
    a6 && a6();
  });
}
function q6() {
  var L4 = yB;
  document.body.classList.add("darkback");
  pL = false;
  sE();
  rU.stop();
  qP();
  kv();
  o7.show();
  nT.removeClass("show");
  hF(nX, "fadeIn", "opacity", pW);
  pI && xI();
}
function q7() {
  var L5 = yB,
    a6 = {
      SgpRc: function (a7) {
        return a7();
      },
      Tyiow: "fadeIn",
      puDyp: function (a7) {
        return a7();
      },
      vnlqD: "BBXiU",
      SYfAm: function (a7, a8) {
        return a7(a8);
      },
      hXxzV: "popupDragViewed",
    };
  nX.removeClass(a6.Tyiow);
  if (pI) xF();
  else {
    if ("BBXiU" === a6.vnlqD) {
      tq();
      qZ();
      hy(nQ.getItem(a6.hXxzV)) && setTimeout(kJ, 600);
    } else {
      aC(aD);
      aE();
      if ("success" == aF.state) {
        aT.latest = new aU();
        aV.totalNbMix = aW.total;
        aX.latest = aY.mixlist;
        aZ.latest.map(function (b8) {
          var L6 = L5;
          b8.mymix = false;
          b8.dateQuery = b5.created;
        });
        b1();
        null == b2.getItem("visit_mixlist") &&
          (b5.setItem("visit_mixlist", true), b6());
      } else aS();
    }
  }
  yb("game", "launch");
}
var q8,
  q9,
  qb,
  qg,
  qh,
  qj,
  qk = [],
  qq = [],
  qv = [],
  qw = [],
  qx = true,
  qy = false,
  qz = false,
  qA = false,
  qB = false,
  qC = 0,
  qD = 0;
function qE() {
  var L7 = yB,
    a6 = {
      gETsZ: function (a7, a8) {
        return a7 + a8;
      },
      luYwI: function (a7, a8) {
        return a7 - a8;
      },
      yZOSK: "metronome",
      LlnHl: "cnv-stage",
      MVGGs: function (a7) {
        return a7();
      },
    };
  pG = true;
  pP = px.looptime;
  pQ = 7;
  sh = sb / pP;
  sj = 100 / pP;
  lO.metro[0].snd = sQ.createBuffer(2, 44100 * (px.looptime / 1000), 44100);
  (rV = new tT(a6.yZOSK)).setSilence();
  (py = new mB("cnv-clock")).init(76, 76, 1, 68, 16);
  rU = new mD(sD);
  pz = new mG(a6.LlnHl);
  pD
    ? (((qh = function () {}).xmlAction = function () {}),
      (qg = function () {}))
    : ((qg = new xx()), (qh = new xD()));
  qj = new xU();
  qb = new mC("#reading-bar", px.recminloop, px.recmaxloop);
  q8 = qG();
  rz();
  q9 = qF();
  qI();
  qk = qH();
  document.getElementById("box-stage-bck").style.backgroundImage =
    "url(" + m1.gameBck.src + ")";
  m1.gameFrontTop &&
    (document.getElementById("box-stage-front-top").style.backgroundImage =
      "url(" + m1.gameFrontTop.src + ")");
  m1.gameFrontBot &&
    (document.getElementById("box-stage-front-bot").style.backgroundImage =
      "url(" + m1.gameFrontBot.src + ")");
  pD ||
    document.querySelectorAll(".picto .bck").forEach((a7, a8) => {
      var L8 = L7;
      a7.style.backgroundImage = "url(" + m1.gamePicto.src + ")";
      a7.style.backgroundPosition = a6.gETsZ(
        (100 / a6.luYwI(px.animearray.length, 1)) * a8,
        "% 0%",
      );
    });
  qL();
  iB();
}
function qF() {
  var L9 = yB,
    a6 = [],
    a7 = "",
    a8 = "",
    a9 = 0,
    ab = lP.length > 10 ? Math.ceil(lP.length / 2) : 1000;
  for (a9 = 0; a9 < lP.length; a9++) {
    var ag =
      a9 < lQ
        ? '<div class="picto" id="picto' +
          a9 +
          '" data-picto-num="' +
          a9 +
          '"><div class="bck"></div><div class="hitzone"></div></div>'
        : '<div class="picto empty"><div class="bck"></div><div class="hitzone"></div></div>';
    a9 < ab ? (a7 += ag) : (a8 += ag);
  }
  oH.find(".pictoline.top").html(a7);
  oH.find(".pictoline.bot").html(a8);
  for (a9 = 0; a9 < lQ; a9++) a6.push(new u5(a9, oH));
  return a6;
}
function qG() {
  var Lb = yB,
    a6 = {
      VfRzO: function (ag, ah) {
        return ag !== ah;
      },
      RUZkr: "#box-loader-polo",
    },
    a7 = [],
    a8 = "",
    a9 = "",
    ab = 0;
  for (ab = 0; ab < pQ; ab++) {
    if (a6.VfRzO("shCjn", "shCjn")) {
      const ah = a8.modio.metadata_kvp?.["find"]((aj) => "rate" === aj.metakey);
      return ah ? a9(ah.metavalue) : null;
    } else {
      a8 +=
        '\n\t\t\t<div class="polo" data-polo-id="' +
        ab +
        '">\n\t\t\t\t<div class="ctrl">\n\t\t\t\t\t<div class="ctrlratio">\n\t\t\t\t\t\t<div class="ctrlflex">\n\t\t\t\t\t\t\t<div class="cbt icon-game-bt-mute"><svg class="svg-box"><use xlink:href="#ic-mute"></use></svg></div>\n\t\t\t\t\t\t\t<div class="cbt icon-game-bt-solo"><svg class="svg-box"><use xlink:href="#ic-solo"></use></svg></div>\n\t\t\t\t\t\t\t<div class="cbt icon-game-bt-delete"><svg class="svg-box"><use xlink:href="#ic-close"></use></svg></div>\n\t\t\t\t\t\t</div>\n\t\t\t\t\t</div>\n\t\t\t\t</div>\n\t\t\t</div>';
      a9 +=
        '\n\t\t\t<div class="zone" data-polo-id="' +
        ab +
        '">\n\t\t\t\t<div class="loader">\n\t\t\t\t\t<div class="bar"></div>\n\t\t\t\t</div>\n\t\t\t</div>';
    }
  }
  document.querySelector("#box-polo").innerHTML = a8;
  document.querySelector(a6.RUZkr).innerHTML = a9;
  for (ab = 0; ab < pQ; ab++) a7.push(new u6(ab, pA));
  return a7;
}
function qH() {
  var Lg = yB,
    a6 = {
      hSFNZ: function (av, aw) {
        return av + aw;
      },
    };
  for (var a7 = [], a8 = 0; a8 < lT; a8++) {
    for (
      var a9 = px.bonusarray[a8],
        ab = a9.code,
        ag = $("#bt-bonus-" + (a8 + 1)),
        ah = 0,
        aj = ab.length;
      ah < aj;
      ah++
    ) {
      var ak = px.animearray[ab[ah] - 1].color;
      $(a6.hSFNZ(".svg.q", ah + 1) + " svg", ag).css({
        fill: ak,
      });
    }
    lO.bonus[a8].predrop ||
      (lO.bonus[a8].predrop = sQ.createBuffer(
        2,
        44100 * (px.looptime / 1000),
        44100,
      ));
    var aq = new mA(a8, a9, lO.bonus[a8]);
    a7.push(aq);
  }
  return a7;
}
function qI() {
  var Lh = yB;
  for (var a6 = "", a7 = 1; a7 <= lT; a7++)
    a6 +=
      '\n\t\t\t<div class="bt-bonus" id="bt-bonus-' +
      a7 +
      '">\n\t\t\t\t<div class="box-loader">\n\t\t\t\t\t<div class="zone"><div class="loader"><div class="bar"></div></div></div>\n\t\t\t\t</div>\n\t\t\t\t<div class="circle"></div>\n\t\t\t\t<div class="quarter">\n\t\t\t\t\t<div class="svg q0"><svg x="0px" y="0px" width="86px" height="86px" viewBox="0 0 86 86"><path d="M83.88,29.72A42.83,42.83,0,1,0,86,43,43,43,0,0,0,83.88,29.72ZM43,58.64A15.69,15.69,0,0,1,27.36,43,15.64,15.64,0,1,1,52.18,55.64,15.52,15.52,0,0,1,43,58.64Z"/></svg></div>\n\t\t\t\t\t<div class="svg q1"><svg x="0px" y="0px" width="86px" height="86px" viewBox="0 0 86 86"><path d="M57.87,38.17l26-8.45A43,43,0,0,0,43,0V27.36A15.65,15.65,0,0,1,57.87,38.17Z"/></svg></div>\n\t\t\t\t\t<div class="svg q2"><svg x="0px" y="0px" width="86px" height="86px" viewBox="0 0 86 86"><path d="M83.88,29.72l-26,8.45a15.58,15.58,0,0,1-5.69,17.47L68.25,77.75a42.83,42.83,0,0,0,15.63-48Z"/></svg></div>\n\t\t\t\t\t<div class="svg q3"><svg x="0px" y="0px" width="86px" height="86px" viewBox="0 0 86 86"><path d="M52.18,55.64a15.55,15.55,0,0,1-18.36,0L17.75,77.75a42.77,42.77,0,0,0,50.5,0Z"/></svg></div>\n\t\t\t\t\t<div class="svg q4"><svg x="0px" y="0px" width="86px" height="86px" viewBox="0 0 86 86"><path d="M27.36,43a15.71,15.71,0,0,1,.77-4.83l-26-8.45a42.88,42.88,0,0,0,15.64,48L33.82,55.64A15.61,15.61,0,0,1,27.36,43Z"/></svg></div>\n\t\t\t\t\t<div class="svg q5"><svg x="0px" y="0px" width="86px" height="86px" viewBox="0 0 86 86"><path d="M43,27.36V0A43,43,0,0,0,2.11,29.72l26,8.45A15.65,15.65,0,0,1,43,27.36Z"/></svg></div>\n\t\t\t\t</div>\n\t\t\t\t<canvas id="canvas-bt-bonus-' +
      a7 +
      '" width="86" height="86"></canvas>\n\t\t\t\t<div class="icon">\n\t\t\t\t\t<div class="icn-bck"></div>\n\t\t\t\t</div>\n\t\t\t\t<div class="hitzone"></div>\n\t\t\t</div>';
  oF.append(a6);
}
var qJ = false,
  qK = false;
function qL() {
  var Lj = yB,
    a6 = {
      TICgc: ".bt.share",
      tuPNr: function (a7, a8) {
        return a7(a8);
      },
    };
  oL.on(j8.down, function (a7) {
    var Lk = Lj;
    a7.preventDefault();
    qK || gq(qN);
  });
  oR.on(j8.down, function (a7) {
    var Lq = Lj;
    a7.preventDefault();
    !qK && pM && gq(qS);
  });
  oT.on(j8.down, function (a7) {
    var Lv = Lj;
    a7.preventDefault();
    qK || gq(qU);
  });
  oS.on(j8.down, function (a7) {
    var Lw = Lj,
      a8 = {
        Zbthw: a6.TICgc,
        HCbGm: ".bt.download",
      };
    "voYaY" === "QyBeh"
      ? (aC.$boxline.find(".bt.watch").on(aD.down, aE),
        aF.$boxline.find(a8.Zbthw).on(aG.down, aH),
        aI.$boxline.find(".bt.link").on(aJ.down, aK),
        aL.$boxline.find(".bt.fav").on(aM.down, aN),
        aO.$boxline.find(".bt.delete").on(aP.down, aQ),
        aR.$boxline.find(a8.HCbGm).on("click", aS))
      : (a7.preventDefault(), qK || gq(qV));
  });
  oM.on(j8.down, function (a7) {
    a7.preventDefault();
    qK || gq(qT);
  });
  oP.on(j8.down, function (a7) {
    var Lx = Lj;
    a7.preventDefault();
    qK || gq(qW);
  });
  oQ.on(j8.down, function (a7) {
    var Ly = Lj;
    a7.preventDefault();
    qK || gq(qX);
  });
  qM();
  tV();
}
function qM() {
  oJ.on(j8.down, function (a6) {
    var Lz = a5;
    a6.preventDefault();
    qK || gq(qN);
  });
}
function qN() {
  qK = true;
  (qJ ? qP : qO)();
}
function qO() {
  var LA = yB;
  document.body.addEventListener(j8.down, qR);
  hE(oK, "open", "transform", qQ, true);
  qJ = true;
}
function qP() {
  var LB = yB;
  document.body.removeEventListener(j8.down, qR);
  hF(oK, "open", "transform", qQ);
  qJ = false;
}
function qQ() {
  qK = false;
}
function qR(a6) {
  var LC = yB;
  oK[0].contains(a6.target) || qN();
}
function qS() {
  sE();
}
function qT() {
  q5();
}
function qU() {
  var LD = yB,
    a6 = {
      wVwwd: function (a7) {
        return a7();
      },
    };
  xj();
}
function qV() {
  xy();
}
function qW() {
  q5(kH);
}
function qX() {
  q5(kI);
}
function qY() {
  var LE = yB;
  if (qx) {
    qx = false;
    for (var a6 = 0; a6 < pQ; a6++) {
      q8[a6].baisser();
    }
  }
}
function qZ(a6) {
  var LF = yB,
    a7 = {
      cFRhV: function (a9, ab) {
        return a9 * ab;
      },
    };
  if (!qx) {
    qx = true;
    for (var a8 = 0; a8 < pQ; a8++) {
      q8[a8].remonte(a7.cFRhV(0.03, a8), false, a6);
    }
  }
}
function r0(a6, a7, a8, a9) {
  var LG = yB;
  a8 = hy(a8) ? 0 : a8;
  var ab = a6,
    ag = a7,
    ah = ag.id,
    aj = lP[ah];
  ab.habiller(ag, s3, aj, a8, a9);
  if (pM) {
    ab.showLoader();
    ab.activerClick();
  } else
    !rW &&
      ((rW = true),
      tM()
        .then(() => {
          r1();
        })
        .catch((ak) => {
          var LH = LG;
          tG()
            .then(() => {
              r1();
            })
            .catch(() => {
              var LI = LH;
              sE();
              kB({
                error: "rebuilding audio",
                action: "reload",
              });
            });
        }));
}
function r1() {
  rW = false;
  tK();
  r2();
  sx();
  qB && xA();
  rC();
}
function r2() {
  var LJ = yB;
  for (var a6 = 0; a6 < pQ; a6++) {
    var a7 = q8[a6];
    a7.getBusy() && a7.activerClick();
  }
}
function r3(a6) {
  var LK = yB;
  if (!rX && !qy) {
    var ab = a6;
    ab.desactiverClick();
    t5() < 500 ? qv.push(ab) : rj(ab);
    var a9 = t8().length;
    (0 !== a9 && a9 != qv.length) || sz();
  }
}
function r4(a6) {
  a6.mute();
}
function r5(a6) {
  var LL = yB;
  a6.unmute();
}
function r6() {
  var LM = yB;
  for (var a6 = t8(), a7 = a6.length, a8 = 0; a8 < a7; a8++) {
    var a9 = a6[a8];
    a9.getSolo() ? a9.unmute() : a9.mute();
  }
}
function r7(a6) {
  var LN = yB;
  for (var a7 = t8(), a8 = a7.length, a9 = 0; a9 < a8; a9++) {
    var ab = a7[a9];
    ab.id != a6.id
      ? (ab.setSolo(false), ab.mute())
      : (ab.setSolo(true), ab.unmute());
  }
}
function r8() {
  var LO = yB;
  for (var a6 = t8(), a7 = a6.length, a8 = 0; a8 < a7; a8++) {
    var a9 = a6[a8];
    a9.setSolo(false);
    qw.push(a9);
  }
  t5() > 500 && r9();
}
function r9() {
  var LP = yB,
    a6 = {
      eMVcu: function (a9, ab) {
        return a9 < ab;
      },
    };
  for (var a7 = 0, a8 = qw.length; a6.eMVcu(a7, a8); a7++) {
    qw[a7].unmute();
  }
  qw = [];
}
function rb() {
  var LQ = yB;
  for (var a6 = t8(), a7 = a6.length, a8 = 0, a9 = 0; a9 < a7; a9++) {
    a6[a9].getSolo() && a8++;
  }
  return a8;
}
function rg() {
  var LR = yB;
  for (var a6 = t8(), a7 = a6.length, a8 = 0; a8 < a7; a8++) {
    var a9 = a6[a8];
    qw.push(a9);
  }
  t5() > 500 && r9();
}
function rh() {
  var LS = yB;
  for (var a6 = t8(), a7 = a6.length, a8 = 0; a8 < a7; a8++) {
    a6[a8].setSolo(false);
  }
}
function rj(a6, a7, a8) {
  var LT = yB;
  rO(a6.getPicto(), false);
  1 == rb() && a6.getSolo() && (a6.setSolo(false), rg());
  a6.deshabiller(a7, rX);
  a6.desactiverClick();
  a6.stopSound(a8);
  var a9 = t8();
  if (1 == a9.length) {
    {
      var ab = a9[0];
      ab.getSolo() && j3 && !j4 && ab.setSolo(false);
    }
  }
}
function rk(a6) {
  for (
    var a7 = qv.length, a8 = rX ? 0.01 : 0.03, a9 = 0, ab = a7 - 1;
    a9 < a7;
    a9++, ab--
  )
    rj(qv[a9], ab * a8, a6);
  qv = [];
}
function rq() {
  var LU = yB;
  for (var a6 = 0, a7 = qq.length; a6 < a7; a6++)
    "hover" != qq[a6].state && qq[a6].mode("regarde");
}
function rv() {
  var LV = yB;
  for (var a6 = 0, a7 = qq.length; a6 < a7; a6++) qq[a6].mode("normal");
}
function rw(a6) {
  var LW = yB;
  for (var a7 = 0, a8 = qq.length; a7 < a8; a7++) {
    var a9 = qq[a7];
    if (a9.hitTestPicto(a6)) {
      a9.rollover();
      a9.pictoHoverId = a6.id;
    } else a9.pictoHoverId == a6.id && (a9.rollout(), (a9.pictoHoverId = null));
  }
}
function rx(a6, a7) {
  var LX = yB,
    a8 = 0,
    a9 = !!hz(a7) && a7,
    ab = qq.length,
    ag = false;
  if (!a9 && !pJ) {
    for (a8 = 0; a8 < ab; a8++)
      if (!ag) {
        var ah = qq[a8];
        ah.hitTestPicto(a6) && ((ag = true), ry(ah, a6));
      }
  }
  if (ag) {
    rz();
    ab = qq.length;
  } else a6.replacer();
}
function ry(a6, a7, a8, a9) {
  var LY = yB,
    ab = {
      ZmHXL: function (ag, ah, aj, ak, aq) {
        return ag(ah, aj, ak, aq);
      },
    };
  a7.absorber(a6);
  rO(a7, true);
  r0(a6, a7, a8, a9);
  rb() > 0 && a6.mute();
}
function rz() {
  var LZ = yB,
    a6 = {
      jMYzz: function (a9, ab) {
        return a9 < ab;
      },
    };
  qq = [];
  for (var a7 = 0; a6.jMYzz(a7, pQ); a7++) {
    var a8 = q8[a7];
    a8.getBusy() || qq.push(a8);
  }
}
var rA = 0;
function rB() {
  var M0 = yB,
    a6 = {
      kCFab: function (a7, a8) {
        return a7 > a8;
      },
      QeUGg: function (a7, a8) {
        return a7 - a8;
      },
    };
  a6.kCFab(a6.QeUGg(gR(), rA), 350) && (sH(), (rA = gR()));
}
function rC() {
  var M1 = yB;
  oU.off()
    .on(j8.down, function (a6) {
      a6.preventDefault();
      gq(rB);
    })
    .addClass("enable");
}
function rD() {
  var M2 = yB;
  oU.off().removeClass("enable");
}
var rE = null;
function rF(a6) {
  var M3 = yB;
  rY = true;
  rE = qk[(s0 = a6) - 1];
  sy(true);
  var a7 = h8(t6() / 1000, 2) - 0.5;
  a7 = a7 < 0.5 ? 0 : a7;
  TweenMax.delayedCall(a7, rH);
}
function rG() {
  var M4 = yB,
    a6 = {
      dCoGt: function (a7) {
        return a7();
      },
    };
  rY && rL();
}
function rH() {
  var M5 = yB;
  oC.addClass("visible");
  oD[0].offsetHeight;
  9 != parseInt(px.version) && oD.addClass("animateFadeIn");
  !qA && !qy && !pD && (rR(oH, true), rR(oI, true));
}
function rI() {
  var M6 = yB;
  oC.removeClass();
  oD.removeClass();
  !qA &&
    !qy &&
    !pD &&
    (oB.removeClass("pointerlock"), rQ(oH, true), rQ(oI, true));
}
function rJ() {
  var M7 = yB;
  iz && !pD && nS.addClass("bottomSlide");
}
function rK() {
  var M8 = yB;
  oC.addClass("visible");
  oB.addClass("pointerlock");
  oD.removeClass();
  tY();
  rJ();
  rE.play();
  rY = false;
  rX = true;
}
function rL() {
  var M9 = yB;
  rN();
  rE && rE.stop();
  rM();
  rY = false;
  rX = false;
  s0 = 0;
  s4 = 0;
  rE = null;
}
function rM() {
  var Mb = yB;
  if (oC.hasClass("visible")) {
    oD.removeClass().addClass("show");
    oD[0].offsetHeight;
    if (nS.hasClass("bottomSlide")) {
      nS.removeClass("bottomSlide");
      oC.one(iE, function () {
        var Mg = Mb;
        oD.addClass("animateFadeOut").one(iF, rI);
      });
    } else oD.addClass("animateFadeOut").one(iF, rI);
  } else rI();
}
function rN() {
  var Mh = yB;
  TweenMax.killTweensOf(rH);
}
function rO(a6, a7) {
  var Mj = yB;
  for (var a8 = a6.id + 1, a9 = 0; a9 < lT; a9++) {
    qk[a9].checkCode(a8, a7);
  }
}
function rP() {
  var Mk = yB;
  if (!qA && !qy) {
    var a6 = rE.getId(),
      a7 = "v" + px.version + "-bonus-complete";
    if (a6 >= (nQ.getItem(a7) || 0) && a6 < lT - 1) {
      var a8 = a6 + 1;
      nQ.setItem(a7, a8);
      qk[a8].unlockme();
      kO();
    }
  }
}
function rQ(a6, a7, a8) {
  var Mq = yB;
  a7 ? hE(a6, "fade", "opacity", a8) : a6.removeClass("fade");
  a6.removeClass("hide");
}
function rR(a6, a7, a8) {
  var Mv = yB;
  a7 ? hE(a6, "fade", "opacity", a8) : a6.removeClass("fade");
  a6.addClass("hide");
}
var rS,
  rT,
  rU,
  rV,
  rW = false,
  rX = false,
  rY = false,
  rZ = false,
  s0 = 0,
  s1 = false,
  s2 = true,
  s3 = 0,
  s4 = 0,
  s6 = 0,
  s8 = 0,
  s9 = 0,
  sb = 0,
  sh = 0,
  sj = 0,
  sk = 0,
  sq = 0,
  sv = 0;
function sw() {
  var Mw = yB;
  rk();
  r9();
  qy && qg.loop();
  qA &&
    (qj.waitForReloop &&
      s4 == rE.nbLoop &&
      ((qj.waitForReloop = false), (qj.reloop = true)),
    qb.loop());
  pM && sx();
  qz && qb.loop();
}
function sx() {
  var Mx = yB,
    a6 = {
      yaNSc: function (a7) {
        return a7();
      },
    };
  rX && s4 == rE.nbLoop && px.bonusendloopA && !s2 && (s2 = true);
  0 == s3 && k1();
  sq = gR();
  pM = true;
  s8 = 0;
  s2 ? ((sg = 0), (sk = 0)) : ((sg = sb), (sk = 1));
  py.start(pP, s2);
  rV.prepare(lO.metro[0].snd);
  qA && qb.isLastLoop() ? rV.onComplete(qb.loop) : rV.onComplete(sw);
  (rY || rX) && sA();
  rX || sB();
  sy();
  rV.play();
  s3++;
  s2 = !s2;
}
function sy(a6) {
  var My = yB,
    a7 = {
      CFZar: function (a8, a9) {
        return a8 > a9;
      },
      NQLvw: function (a8, a9) {
        return a8 / a9;
      },
    };
  rY &&
    (a6
      ? (s2 || !px.bonusloopA) &&
        a7.CFZar(t5(), 600) &&
        rE.playPredrop(h8(a7.NQLvw(t3(), 1000), 2))
      : s2 || rE.playPredrop(0));
}
function sz() {
  var Mz = yB,
    a6 = {
      EABDm: function (a9) {
        return a9();
      },
    };
  pM = false;
  s2 = true;
  s3 = 0;
  sk = 0;
  py.stop();
  rL();
  rk(rX);
  rV.stop();
  rD();
  qz && xB();
  qA && xG();
  k2();
}
function sA() {
  var MA = yB,
    a6 = {
      OMaCS: function (a8) {
        return a8();
      },
      LAPyn: function (a8) {
        return a8();
      },
    },
    a7 = !px.bonusloopA || s2;
  qA && (a7 = !!qj.waitForReloop || a7);
  a7 && !rX && (rK(), sF());
  rX && ++s4 > rE.nbLoop && (rP(), rL());
}
function sB() {
  var MB = yB;
  for (var a6 = 0; a6 < pQ; a6++) {
    var a7 = q8[a6];
    if (a7.getBusy()) {
      if (a7.waitOneLoop) {
        a7.showLoader();
        a7.waitOneLoop = false;
      } else sC(a7);
    }
  }
}
function sC(a6) {
  var MC = yB;
  var a9 = a6,
    ab = 0 == sk ? "sndA" : "sndB";
  a9.sound.prepare(lO.sound[a9.getAssetId()][ab]);
  a9.hideLoader();
  a9.getMute() || a9.getHide() || a9.mode("anime");
  a9.playSound();
}
function sD() {
  var MD = yB,
    a6 = {
      rkeEV: function (a8, a9) {
        return a8 * a9;
      },
      iWUcR: function (a8, a9) {
        return a8(a9);
      },
    };
  rS = gR();
  rT = t3();
  s5 = t4();
  s6 = a6.rkeEV(rT, sj);
  s7 = px.bonusloopA ? h8(100 - (s7 = t5(!s2) * sj) / 2, 2) : s6;
  s8 = Math.floor(rT * sh);
  py.render();
  qb.render();
  hy(rE) || (rX && rE.render());
  if (!rX) {
    pz.clear();
    for (var a7 = 0; a7 < pQ; a7++) q8[a7].draw();
  }
}
function sE() {
  var ME = yB;
  qy && xv();
  tY();
  var a6,
    a7,
    a8 = t8();
  for (a6 = 0, a7 = a8.length; a6 < a7; a6++) {
    var a9 = a8[a6];
    qv.push(a9);
  }
  for (a6 = 0, a7 = qk.length; a6 < a7; a6++) {
    qk[a6].reinit();
  }
  tJ(sz);
}
function sF() {
  var MF = yB;
  for (var a6 = t8(), a7 = 0, a8 = a6.length; a7 < a8; a7++)
    a6[a7].hideLoader();
}
var sG = false;
function sH() {
  var MG = yB,
    a6 = {
      nkpjt: function (a7, a8) {
        return a7(a8);
      },
      yMaol: "bt.yes",
      QfNin: "XbHGI",
    };
  pN
    ? "GyNwJ" === a6.QfNin
      ? (ax(ay) && az.preventDefault(),
        aA.electron
          ? aB.ipc.close()
          : aC.cordova &&
            aD.open(
              aE("txt.quitAppConfirm"),
              "",
              [aF(a6.yMaol), aG("bt.no")],
              [
                () => {
                  var MH = MG;
                  aJ.app.exitApp();
                },
              ],
            ),
        aI.close())
      : ((sG = false), sJ())
    : ((sG = true), sI());
}
function sI() {
  var MI = yB,
    a6 = {
      iMCcj: function (a7) {
        return a7();
      },
      mHGwN: function (a7, a8) {
        return a7(a8);
      },
    };
  !pN &&
    ((pN = true),
    (sv = gR()),
    nS.addClass("pause"),
    sO(),
    pL &&
      (qJ && qP(),
      pM && !sR && (py.pause(), TweenMax.pauseAll(), rE && rE.pause()),
      sR && clearTimeout(xC),
      rU.stop(),
      tY()));
}
function sJ() {
  var MJ = yB,
    a6 = {
      nHlpX: function (a7) {
        return a7();
      },
    };
  pN &&
    ((pN = false),
    (sq += gR() - sv),
    nS.removeClass("pause"),
    sP(),
    pL &&
      (pM && !sR && (py.resume(), TweenMax.resumeAll(), rE && rE.resume()),
      sR && xR(),
      rU.start()));
}
function sK() {
  var MK = yB;
  sI();
  s1 = true;
  tk();
  TweenMax.killTweensOf(sM);
}
function sL() {
  var ML = yB;
  s1 = false;
  tN = true;
  TweenMax.killTweensOf(sM);
  TweenMax.delayedCall(0.25, sM);
}
function sM() {
  var MM = yB;
  tq();
  pL && null != oW && "dialogStillHere" != oW.$div.attr("data-name")
    ? kF()
    : sG || sJ();
}
function sN() {
  tk();
  tO(function () {
    var MN = a5,
      a6 = {
        xSRoR: "false",
      };
    {
      sG || sJ();
      tq();
    }
  });
}
function sO() {
  var MO = yB,
    a6 = {
      ARfRP: function (a7, a8) {
        return a7(a8);
      },
    };
  tJ(() => {
    var MP = MO;
    sQ.suspend()
      .then(() => {})
      .catch((a7) => {});
  });
}
function sP() {
  var MQ = yB;
  sQ.resume()
    .then(() => {
      tM()
        .then(() => {
          tK();
        })
        .catch((a6) => {
          sE();
        });
    })
    .catch((a6) => {
      sE();
    });
}
var sQ,
  sR = false;
function sS() {
  var MR = yB;
  if (!pN && !sR) {
    sR = true;
    pM = false;
    rV.stop();
    sU();
    qj.stop();
    qb.froze();
    rU.stop();
    py.stop(true);
    pz.saveImage();
    pz.showImage();
    if (hz(rE)) {
      if (rY) rL();
      else rX && (rN(), rE.sound.stop(), rE.pause(), (rX = false));
    }
  }
}
function sT(a6) {
  var MS = yB,
    a7 = {
      OyYwQ: function (ab) {
        return ab();
      },
      ArYtr: "show animateFadeOut",
    };
  if (!pN && sR) {
    sR = false;
    var a8 = rE,
      a9 = false;
    qj.loop(a6);
    rU.start();
    qb.unfroze();
    a8 && (rZ ? (rE.getId() != a8.getId() ? a8.stop() : (a9 = true)) : rL());
    if (rZ) {
      rZ = false;
      qj.waitForReloop = true;
      sx();
      !a9 && (oD[0].offsetHeight, oD.removeClass().addClass(a7.ArYtr));
    } else pz.showImage();
  }
}
function sU() {
  var MT = yB,
    a6 = {
      HFjrk: function (ab) {
        return ab();
      },
      Bcprh: function (ab, ag, ah) {
        return ab(ag, ah);
      },
    };
  for (var a7 = t8(), a8 = 0, a9 = a7.length; a8 < a9; a8++) {
    rO(a7[a8].getPicto(), false);
    a7[a8].stopSound();
    a7[a8].deshabiller(0, true);
    a7[a8].desactiverClick();
  }
}
function sV(a6, a7) {
  var MU = yB,
    a8 = {
      GnpbQ: function (a9, ab) {
        return a9 - ab;
      },
    };
  rZ = true;
  rY = true;
  (rE = qk[(s0 = a6)]).prepareVideo(a7);
  s4 = a8.GnpbQ(a7, 1);
}
function sW(a6) {
  var MV = yB,
    a7 = {
      ZHYhY: function (ak, aq) {
        return ak < aq;
      },
    };
  for (
    var a8 = t8(), a9 = qk[a6 - 1], ab = [], ag = 0, ah = a8.length;
    a7.ZHYhY(ag, ah);
    ag++
  ) {
    var aj = a8[ag].getPicto().id;
    a9.hasCode(aj + 1) && ab.push(a8[ag].id);
  }
  sX(ab);
  t0(a6);
}
function sX(a6) {
  var MW = yB,
    a7 = {
      dhzcO: function (ah, aj) {
        return ah > aj;
      },
    };
  TweenMax.killTweensOf(sZ);
  var a8 = t8();
  if (a7.dhzcO(a8.length, 1))
    for (var a9 = 0, ab = a8.length; a9 < ab; a9++) {
      var ag = a8[a9];
      gB(a6, ag.id)
        ? ag.getHide() && ag.stopHidingYourself()
        : ag.hideYourself();
    }
}
function sY(a6) {
  var MX = yB,
    a7 = {
      SKfDC: function (ag, ah) {
        return ag < ah;
      },
      slZxg: function (ag, ah, aj) {
        return ag(ah, aj);
      },
      jxMXL: function (ag) {
        return ag();
      },
    },
    a8 = tj(),
    a9 = a6 || 0,
    ab = a7.SKfDC(h8((gR() - a9) / 1000, 2), 1) ? 1 : 0.1;
  TweenMax.delayedCall(ab, sZ, [a8]);
}
function sZ(a6) {
  var MY = yB;
  for (var a7 = 0, a8 = a6.length; a7 < a8; a7++) a6[a7].stopHidingYourself();
  t1();
}
function t0(a6) {
  var MZ = yB,
    a7 = {
      ZHbEe: function (ak, aq) {
        return ak - aq;
      },
    };
  t1();
  for (
    var a8 = qk[a7.ZHbEe(a6, 1)].getCode(),
      a9 = a8.length,
      ab = 0,
      ag = q9.length;
    ab < ag;
    ab++
  )
    for (var ah = q9[ab], aj = 0; aj < a9; aj++)
      gB(a8, ah.id + 1) || ah.hideYourself();
}
function t1() {
  var N0 = yB;
  for (var a6 = 0, a7 = q9.length; a6 < a7; a6++) q9[a6].stopHiddingYourself();
}
function t2(a6, a7) {
  var N1 = yB,
    a8 = {
      xKZLN: function (aw, ax) {
        return aw + ax;
      },
      RKiRx: function (aw, ax) {
        return aw + ax;
      },
      UwLES: function (aw, ax) {
        return aw + ax;
      },
    };
  a6 = -1 == a6.indexOf("/") ? a6.split("-").join("/") : a6;
  var a9 = new Date(a6);
  if (a7) {
    var ab = a9.getHours(),
      ag = a9.getMinutes(),
      ah = a9.getSeconds();
    return (
      (ab = ab < 10 ? (ab = String("0" + ab)) : String(ab)),
      (ag = ag < 10 ? (ag = String(a8.xKZLN("0", ag))) : String(ag)),
      (ah = ah < 10 ? (ah = String(a8.RKiRx("0", ah))) : String(ah)),
      String(ab + ":" + ag + ":" + ah)
    );
  }
  var aj = a9.getDate(),
    ak = a9.getMonth(),
    aq = a9.getFullYear(),
    av = aj + " " + lN("txt.months")[ak] + " " + aq;
  return (
    ("zh-cn" != l2.toLowerCase() && "zh-tw" != l2.toLowerCase()) ||
      (av = a8.RKiRx(a8.UwLES(aq + " 年 " + (ak + 1), " 月 "), aj) + " 日"),
    av
  );
}
function t3(a6) {
  var N2 = yB,
    a7 = {
      hssAd: function (a8, a9) {
        return a8 - a9;
      },
    };
  return pM || a6 ? a7.hssAd(rS, sq) : 0;
}
function t4() {
  var N3 = yB,
    a6 = {
      LVgcf: function (a7, a8) {
        return a7 - a8;
      },
    };
  return a6.LVgcf(pP, t3());
}
function t5(a6) {
  var a7 = {
    oTvAX: function (a8) {
      return a8();
    },
  };
  return (a6 = undefined !== a6 && a6)
    ? 2 * pP - (gR() - sq)
    : pP - (gR() - sq);
}
function t6() {
  var N4 = yB;
  return t5(!!px.bonusloopA && !s2);
}
function t7(a6) {
  var N5 = yB,
    a7 = Math.floor(Math.random() * a6.length);
  return a6.splice(a7, 1)[0];
}
function t8() {
  var N6 = yB;
  for (var a6 = [], a7 = 0; a7 < pQ; a7++) {
    var a8 = q8[a7];
    a8.getBusy() && a6.push(a8);
  }
  return a6;
}
function t9() {
  var N7 = yB;
  for (var a6 = [], a7 = t8(), a8 = 0, a9 = a7.length; a8 < a9; a8++) {
    var ab = a7[a8];
    ab.getMute() || a6.push(ab);
  }
  return a6;
}
function tb() {
  var N8 = yB,
    a6 = {
      RCZNS: function (ab, ag) {
        return ab !== ag;
      },
    };
  for (var a7 = [], a8 = 0; a8 < pQ; a8++) {
    if (a6.RCZNS("bSwsv", "bSwsv"))
      ah.forEach(function (aD) {
        ax == ay(az) + aD + aA && (aB = true);
      });
    else {
      var a9 = q8[a8];
      a9.getBusy() || a7.push(a9);
    }
  }
  return a7;
}
function tg() {
  var N9 = yB;
  for (var a6 = [], a7 = 0; a7 < lQ; a7++) {
    var a8 = q9[a7];
    a8.used && a6.push(a8);
  }
  return a6;
}
function th() {
  var Nb = yB,
    a6 = {
      XzHCL: function (ab, ag) {
        return ab < ag;
      },
    };
  for (var a7 = [], a8 = 0; a6.XzHCL(a8, lQ); a8++) {
    var a9 = q9[a8];
    a9.used || a7.push(a9);
  }
  return a7;
}
function tj() {
  var Ng = yB;
  for (var a6 = [], a7 = t8(), a8 = 0, a9 = a7.length; a8 < a9; a8++) {
    var ab = a7[a8];
    ab.getHide() && a6.push(ab);
  }
  return a6;
}
function tk() {
  var Nh = yB;
  nV.addClass("show");
  tY();
}
function tq() {
  var Nj = yB;
  nV.removeClass("show");
}
async function tv(a6) {
  var Nk = yB,
    a7 = {
      WWHvu: function (a8, a9) {
        return a8(a9);
      },
    };
  a6.path = a6.path || "";
  a6.file = a6.file || "";
  if (window.cordova)
    return new Promise((a8, a9) => {
      var Nm = Nk;
      window.hasOwnProperty("resolveLocalFileSystemURL") &&
      cordova.hasOwnProperty("file")
        ? window.resolveLocalFileSystemURL(
            cordova.file.dataDirectory,
            (ab) => {
              var Nq = Nm;
              ab.getDirectory(
                a6.path,
                {
                  create: false,
                },
                (ag) => {
                  var Nv = Nq;
                  ag.getFile(
                    a6.file,
                    {
                      create: false,
                    },
                    (ah) => {
                      var Nw = Nv;
                      ah.file((aj) => {
                        var Nx = Nw;
                        const ak = new FileReader();
                        ak.onload = (aq) => {
                          var Ny = Nx;
                          a8({
                            data: JSON.parse(aq.target.result),
                          });
                        };
                        ak.onerror = (aq) => a9(new Error("Read bug"));
                        ak.readAsText(aj);
                      });
                    },
                    (ah) =>
                      a8({
                        notfound: true,
                      }),
                  );
                },
                (ag) =>
                  a8({
                    notfound: true,
                  }),
              );
            },
            (ab) => a9(new Error("Root folder not found")),
          )
        : a9(new Error("File plugin missing"));
    });
  if (window.electron)
    return new Promise((a8, a9) => {
      var Nz = Nk;
      if (electron.ipc && electron.ipc.readUserFile) {
        var ab = electron.ipc.readUserFile({
          path: a6.path,
          file: a6.file,
        });
        ab.data
          ? a8({
              data: JSON.parse(ab.data),
            })
          : ab.notfound
            ? a8({
                notfound: 1,
              })
            : a9(new Error("IPC read"));
      } else a9(new Error("IPC missing"));
    });
  throw new Error("Env bug");
}
async function tw(a6) {
  var NA = yB;
  a6.path = a6.path || "";
  a6.file = a6.file || "";
  if (window.cordova)
    return new Promise((a7, a8) => {
      var NB = NA;
      window.hasOwnProperty("resolveLocalFileSystemURL") &&
      cordova.hasOwnProperty("file")
        ? window.resolveLocalFileSystemURL(
            cordova.file.dataDirectory,
            (a9) => {
              var NC = NB;
              a9.getDirectory(
                a6.path,
                {
                  create: true,
                },
                (ab) => {
                  var ND = NC,
                    ag = {
                      zwjot: "ojmqN",
                    };
                  ab.getFile(
                    a6.file,
                    {
                      create: true,
                    },
                    (ah) => {
                      var NE = ND;
                      ah.createWriter((aj) => {
                        var NF = NE;
                        "IqMbA" !== ag.zwjot
                          ? ((aj.onwriteend = () =>
                              a7({
                                ok: true,
                              })),
                            (aj.onerror = (ak) => a8(new Error("File writer"))),
                            aj.write(JSON.stringify(a6.data, null, 2)))
                          : this.addClass("animateFadeOut").one(
                              a8,
                              function (aq) {
                                var NG = NF;
                                ab(aq.target).removeClass(
                                  "animateFadeIn animateFadeOut",
                                );
                              },
                            );
                      });
                    },
                    (ah) => a8(new Error("Write file")),
                  );
                },
                (ab) => a8(new Error("Write folder")),
              );
            },
            (a9) => a8(new Error("Root folder not found")),
          )
        : a8(new Error("file plugin missing"));
    });
  if (window.electron)
    return new Promise((a7, a8) => {
      var NH = NA;
      if (electron.ipc && electron.ipc.writeUserFile) {
        var a9 = electron.ipc.writeUserFile({
          path: a6.path,
          file: a6.file,
          data: JSON.stringify(a6.data, null, 2),
        });
        a9.ok
          ? a7({
              ok: true,
            })
          : a8(new Error(a9.msg));
      } else a8(new Error("IPC missing"));
    });
  throw new Error("Env bug");
}
async function tx(a6) {
  var NI = yB,
    a7 = {
      yglOu: function (a8, a9) {
        return a8(a9);
      },
    };
  a6.path = a6.path || "";
  a6.file = a6.file || "";
  if (window.cordova)
    return new Promise((a8, a9) => {
      var NJ = NI;
      if (
        window.hasOwnProperty("resolveLocalFileSystemURL") &&
        cordova.hasOwnProperty("file")
      ) {
        let ab =
          cordova.file.dataDirectory + a6.path + (a6.file ? "/" + a6.file : "");
        window.resolveLocalFileSystemURL(
          ab,
          (ag) => {
            var NK = NJ;
            ag.isFile
              ? ag.remove(
                  () =>
                    a8({
                      ok: 1,
                    }),
                  (ah) => a9(new Error("Delete file")),
                )
              : ag.isDirectory
                ? ag.removeRecursively(
                    () =>
                      a8({
                        ok: 1,
                      }),
                    (ah) => a9(new Error("Delete folder")),
                  )
                : a9(new Error("Unknown entry type"));
          },
          (ag) => a9(new Error("Root folder not found")),
        );
      } else a9(new Error("File plugin missing"));
    });
  if (window.electron)
    return new Promise((a8, a9) => {
      var NL = NI;
      if (electron.ipc && electron.ipc.deleteUserFile) {
        var ab = electron.ipc.deleteUserFile({
          path: a6.path,
          file: a6.file,
        });
        ab.ok
          ? a8({
              ok: 1,
            })
          : ab.notfound
            ? a9(new Error("Not found"))
            : a9(new Error(ab.msg));
      } else a9(new Error("IPC missing"));
    });
  throw new Error("Env bug");
}
async function ty(a6) {
  var NM = yB,
    a7 = {
      TJtwR: "Env bug",
    };
  if (window.cordova)
    return new Promise((a8, a9) => {
      var NN = NM;
      window.hasOwnProperty("resolveLocalFileSystemURL") &&
      cordova.hasOwnProperty("file")
        ? window.resolveLocalFileSystemURL(
            cordova.file.dataDirectory,
            (ab) => {
              var NO = NN;
              ab.getDirectory(
                a6.path,
                {
                  create: false,
                },
                (ag) => {
                  var NP = NO,
                    ah = {
                      ETqrx: function (av) {
                        return av();
                      },
                    };
                  const aj = ag.createReader(),
                    ak = [],
                    aq = () => {
                      var NS = NP;
                      aj.readEntries(
                        (av) => {
                          var NQ = a5,
                            aw = {
                              CuxoT: "pop.noCoServerText",
                            };
                          {
                            if (av.length > 0) {
                              av.forEach((ax) => {
                                var NR = NQ;
                                ak.push({
                                  name: ax.name,
                                  isDirectory: ax.isDirectory,
                                  isFile: ax.isFile,
                                });
                              });
                              aq();
                            } else a8(ak);
                          }
                        },
                        (av) => a9(new Error("Read bug")),
                      );
                    };
                  aq();
                },
                (ag) => a9(new Error("Folder not found")),
              );
            },
            (ab) => a9(new Error("Root not found")),
          )
        : a9(new Error("File plugin missing"));
    });
  if (window.electron)
    return new Promise((a8, a9) => {
      var NT = NM;
      electron.ipc && electron.ipc.deleteUserFile
        ? a8(
            electron.ipc.listUserFiles({
              path: a6.path,
            }),
          )
        : a9(new Error("IPC missing"));
    });
  throw new Error(a7.TJtwR);
}
var tz, tA;
function tG() {
  var a6 = {
    zQcNO: function (a7) {
      return a7();
    },
  };
  return new Promise(function (a7, a8) {
    var NU = a5;
    tI();
    tH();
    sQ.resume()
      .then(() => {
        a7();
      })
      .catch((a9) => {
        a8(a9);
      });
  });
}
function tH() {
  var NV = yB;
  (sQ = new AudioContext()).onstatechange = tL;
  sQ.hasOwnProperty("sampleRate");
  sQ.hasOwnProperty("baseLatency");
  (tz = sQ.createGain()).connect(sQ.destination);
  tz.gain.value = 0;
}
function tI() {
  var NW = yB,
    a6 = {
      AXTkI: function (a9, ab) {
        return a9 / ab;
      },
    };
  if (sQ) {
    var a7 = sQ.createBuffer(2, a6.AXTkI(44100, 2), 44100),
      a8 = sQ.createBufferSource();
    a8.buffer = a7;
    a8.connect(sQ.destination);
    a8.start(0);
    a8.disconnect();
    sQ.close();
    sQ = null;
  }
}
function tJ(a6) {
  var NX = yB;
  tz.gain.cancelScheduledValues(sQ.currentTime);
  tz.gain.setTargetAtTime(0, sQ.currentTime, 0.015);
  setTimeout(() => {
    var NY = NX;
    tz.gain.value = 0;
    a6 && a6();
  }, 90);
}
function tK(a6) {
  var NZ = yB;
  tz.gain.cancelScheduledValues(sQ.currentTime);
  tz.gain.setTargetAtTime(1, sQ.currentTime, 0.015);
  setTimeout(() => {
    var O0 = NZ;
    tz.gain.value = 1;
    a6 && a6();
  }, 90);
}
function tL() {
  var O1 = yB,
    a6 = {
      JPxUq: function (a7) {
        return a7();
      },
    };
  sQ && "running" != sQ.state && pL && pM && !pN && !s1 && (sK(), sL());
}
function tM() {
  var a6 = {
    JCVYL: function (a7, a8, a9) {
      return a7(a8, a9);
    },
  };
  return new Promise(function (a7, a8) {
    var O2 = a5;
    if (sQ && sQ.currentTime) {
      var a9 = sQ.currentTime;
      setTimeout(() => {
        var O3 = O2;
        a9 == sQ.currentTime
          ? a8(new Error("audioCtx.currentTime is stuck"))
          : a7();
      }, 150);
    } else a8(new Error("audioCtx or audioCtx.currentTime is null"));
  });
}
var tN = true;
function tO(a6) {
  var O4 = yB;
  if (!tN) return (a6 && a6(), false);
  tN = false;
  var a7 = new tT();
  a7.setSilence();
  a7.prepare(lO.sound[0].sndA);
  a7.play();
  a7.stop();
  if (qk.length) {
    var a8 = 0;
    qk.forEach(function (a9) {
      var O5 = O4,
        ab = a9.video.currentTime;
      a9.video
        .play()
        .then(function () {
          var O6 = O5;
          a9.video.pause();
          a9.video.currentTime = ab;
          ++a8 == qk.length && a6 && a6();
        })
        .catch(function (ag) {
          var O7 = O5;
          kB({
            error: "force video play",
          });
          throw new Error(ag);
        });
    });
  } else a6 && a6();
}
function tP() {}
function tQ() {}
function tR() {}
function tS() {
  return false;
}
var tT = function (a6) {
    var O8 = yB,
      a7 = {
        XGbHg: function (av, aw) {
          return av - aw;
        },
        wmvAr: function (av, aw) {
          return av !== aw;
        },
        wfbPT: "Aucun AudioContxt n'a été déclaré",
      };
    if ("object" != typeof sQ || !sQ) throw new Error(a7.wfbPT);
    var a8 = this,
      a9 = null,
      ab = null,
      ag = null,
      ah = 0,
      aj = false,
      ak = false,
      aq = false;
    this.getMute = function () {
      return aj;
    };
    this.getDuration = function () {
      var O9 = O8;
      return null != ab ? ab.duration : 0;
    };
    this.getCurrentTime = function () {
      var Ob = O8;
      return null != a9 && null != a9.context ? a9.context.currentTime : 0;
    };
    this.setSilence = function () {
      aq = true;
    };
    this.setVolume = function (av) {
      var Og = O8;
      ag.gain.setValueAtTime(av, sQ.currentTime);
    };
    this.onComplete = function (av) {
      a9.onended = av;
      0;
    };
    this.prepare = function (av, aw) {
      var Ok = O8;
      ab = av;
      ag = sQ.createGain();
      (a9 = sQ.createBufferSource()).buffer = ab;
      var ax = 0 == aw || aj || aq ? 0 : 1;
      a8.setVolume(ax);
      a9.connect(ag);
      ag.connect(tz);
      tz.connect(sQ.destination);
    };
    this.play = function (av, aw) {
      var Oq = O8;
      ak = true;
      ah =
        (ah =
          (ah = h8(av, 3) || 0) > a8.getDuration()
            ? a7.XGbHg(h8(a8.getDuration(), 2), 0.01)
            : ah) < 0
          ? 0
          : ah;
      a9.start(0, ah);
      a7.wmvAr(true, aw) || aj || aq || a8.fadeIn();
    };
    this.stop = function (av) {
      var Ov = O8;
      av || null == a9 || !ak || aq || aj ? a8.stopSource() : a8.fadeOut(true);
    };
    this.stopSource = function () {
      var Ow = O8;
      null != a9 && ak && (a9.stop(0), (a9.onended = null));
      a9 = null;
      ag = null;
      aj = false;
      ah = 0;
      0;
      ak = false;
    };
    this.fadeOut = function (av) {
      var Ox = O8;
      ag.gain.setTargetAtTime(0, sQ.currentTime, 0.015);
      av && (a9.stop(sQ.currentTime + 0.09), (a9.onended = a8.stopSource));
    };
    this.fadeIn = function () {
      var Oy = O8;
      ag.gain.setTargetAtTime(1, sQ.currentTime, 0.015);
    };
    this.mute = function () {
      a9 && !aq && a8.fadeOut();
      aj = true;
    };
    this.unmute = function () {
      a9 && !aq && a8.fadeIn();
      aj = false;
    };
  },
  tU = [];
function tV() {
  var Oz = yB;
  document.body.addEventListener(j8.down, tW);
  document.body.addEventListener(j8.up, tX);
  document.body.addEventListener(j8.cancel, tX);
  document.body.addEventListener(j8.leave, tX);
  document.body.addEventListener(j8.move, tZ);
}
function tW(a6) {
  var OA = yB,
    a7 = {
      BeqIC: "liked",
      tqUer: function (ah, aj) {
        return ah || aj;
      },
      bPOec: "cdnUy",
      LYBFp: "QXypg",
    };
  if (u0(a6)) {
    var a8 = "targetTouches" in a6 ? a6.targetTouches[0] : a6,
      a9 = a8.target.parentNode.dataset.pictoNum,
      ab = q9[a9];
    if (!ab.locked) {
      if (a7.bPOec === "xIUnp") {
        !(function () {
          var OB = OA;
          ak.addClass(a7.BeqIC);
          aq.delayedCall(0.5, function () {
            var OC = OB;
            aw.removeClass("disabled");
          });
        })();
        aj("nblike");
      } else {
        qC = a8.pageX;
        qD = a8.pageY;
        if (!ab.onDrag && -1 == u1("pictoNum", a9)) {
          if (a7.LYBFp === "QXypg") {
            var ag = {
              event: a6,
              uniqueId: "identifier" in a8 ? a8.identifier : a8.pointerId,
              picto: ab,
              pictoNum: a9,
              dropForced: false,
            };
            if (ab.used) ab.usedTouchStart();
            else {
              ab.startDrag();
              ab.moveDrag(a8.pageX, a8.pageY);
              rq();
            }
            tU.push(ag);
          } else {
            ah = a7.tqUer(aj, "id");
            for (var ak in ak) if (aq == av[ak][aw]) return true;
            return false;
          }
        }
      }
    }
  }
}
function tX(a6) {
  var OD = yB,
    a7 = {
      XmxAs: function (ab, ag) {
        return ab >= ag;
      },
      IZdtV: function (ab, ag, ah) {
        return ab(ag, ah);
      },
    };
  if (tU.length) {
    var a8 = u1(
      "uniqueId",
      (a6 = "changedTouches" in a6 ? a6.changedTouches[0] : a6)[
        "identifier" in a6 ? "identifier" : "pointerId"
      ],
    );
    if (a7.XmxAs(a8, 0)) {
      var a9 = tU[a8].picto;
      if (a9.used) a9.usedTouchEnd();
      else {
        a9.stopDrag();
        rx(a9, tU[a8].dropForced);
      }
      1 == tU.length && rv();
      tU.splice(a8, 1);
    }
  }
}
function tY() {
  var OE = yB;
  for (; tU.length;) {
    var a6 = tU[0];
    a6.dropForced = true;
    tX(a6.event);
  }
}
function tZ(a6) {
  var OF = yB,
    a7 = {
      mfAzJ: function (ab, ag) {
        return ab(ag);
      },
      owSRD: "#mixlist #latestbox .boxinfo",
      UUKAQ: "targetTouches",
      bpdyk: function (ab, ag) {
        return ab in ag;
      },
      MEfOB: "identifier",
      SwRkz: function (ab, ag) {
        return ab !== ag;
      },
      VWeHt: "gautS",
    };
  if (tU.length) {
    var a8 = u1(
      "uniqueId",
      (a6 = a7.UUKAQ in a6 ? a6.targetTouches[0] : a6)[
        a7.bpdyk("identifier", a6) ? a7.MEfOB : "pointerId"
      ],
    );
    if (a8 >= 0) {
      if (a7.SwRkz(a7.VWeHt, "TrQQt")) {
        var a9 = tU[a8].picto;
        a9.onDrag &&
          (a9.moveDrag(a6.pageX, a6.pageY),
          rw(a9),
          (qC = tU[tU.length - 1].picto.pointerAxis.px),
          (qD = tU[tU.length - 1].picto.pointerAxis.py));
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
          : cC(a7.owSRD).html(cD.txt.latestMixInfo.split("<br>")[0]);
        cE("#mixlist #list-day .boxinfo").html(cF.txt.top50Info);
        cG("#mixlist #list-week .boxinfo").html(cH.txt.top50Info);
        cI("#mixlist #list-month .boxinfo").html(cJ.txt.top50Info);
        cK("#mixlist #list-year .boxinfo").html(cL.txt.top50Info);
        cM("#mixlist .box-info .offline .txt").html(cN.txt.offline);
        cO("#watch-info #bt-save .txt").html(cP.bt.save);
        cQ("#watch-info .offline .txt").html(cR.txt.offline);
        if (cS && cT.getMixlist) {
          var ag =
            0 == d5.getMixlist().length
              ? d6("txt.mixlistEmpty")
              : d7("txt.mixlistInfo");
          d8("#mixlist #list-mymix .boxinfo").html(ag);
        }
        cY("#watch-info .date, .box-info .date").each(function () {
          var OG = OF;
          if (ag(this).attr("data-date")) {
            var dw = dj(this).attr("data-date");
            dk(this).html(dq(dw));
          }
        });
        d3("#pop-switch .title").html(d4.txt.enjoyVersion);
      }
    }
  }
}
function u0(a6) {
  var OH = yB;
  return (
    a6.target.classList.contains("hitzone") &&
    a6.target.parentNode.classList.contains("picto")
  );
}
function u1(a6, a7) {
  return tU.findIndex((a8) => a8[a6] == a7);
}
var u2,
  u3,
  u4,
  u5 = function (a6, a7) {
    var OI = yB,
      a8 = {
        dKdvI: "ZKmGG",
        zDvQu: "AJJUX",
        OBeqG: function (ak, aq) {
          return ak + aq;
        },
      },
      a9,
      ab = this,
      ag = a7.find("#picto" + a6),
      ah = 0,
      aj = j5 ? 1.1 : 1.2;
    this.id = a6;
    this.used = false;
    this.locked = false;
    this.onDrag = false;
    this.polo = null;
    this.pointerAxis = {
      px: 0,
      py: 0,
    };
    this.startDrag = function () {
      var OJ = OI;
      a9 = ag[0].getBoundingClientRect();
      ab.onDrag = true;
      ag.removeClass("flashme");
      ag.addClass("drag");
    };
    this.moveDrag = function (ak, aq) {
      var OK = OI;
      ab.setTranslation(ak, aq);
    };
    this.stopDrag = function () {
      var OM = OI;
      ab.onDrag = false;
      ag.removeClass("drag");
    };
    this.replacer = function () {
      var ON = OI;
      ab.locked = true;
      ag.addClass("replacer").one(iF, ab.replacerFini);
    };
    this.absorber = function (ak) {
      var OO = OI;
      ag.css({
        transform: "translate3d(0px, 0px, 0px)",
      });
      ag.removeClass("replacer");
      ag.addClass("griser");
      ab.used = true;
      ab.polo = ak;
    };
    this.reactiver = function (ak) {
      var OP = OI;
      {
        ab.locked = true;
        var aq = !!hz(ak) && ak;
        ag.removeClass("griser");
        ab.polo = null;
        !aq || qy || qA
          ? ab.replacerFini()
          : ag.addClass("flashme").one(iF, function (av) {
              var OQ = OP;
              $(av.target).removeClass("flashme");
              ab.replacerFini();
            });
      }
    };
    this.replacerFini = function () {
      var OR = OI;
      ag.removeClass("replacer");
      ag.css({
        transform: "translate3d(0px, 0px, 0px)",
      });
      ab.used = false;
      ab.locked = false;
      ab.pointerAxis = {
        px: 0,
        py: 0,
      };
    };
    this.usedTouchStart = function () {
      var OS = OI;
      ah = gR();
      sX([ab.polo.id]);
    };
    this.usedTouchEnd = function () {
      var OT = OI;
      a8.dKdvI !== a8.zDvQu ? (sY(ah), (ah = 0)) : !a9 && ((ah = true), aj());
    };
    this.checkusedTouchStart = function () {
      var OU = OI;
      0 != ah && ab.usedTouchEnd();
    };
    this.hideYourself = function () {
      var OV = OI;
      ag.addClass("hideYourself");
    };
    this.stopHiddingYourself = function () {
      var OW = OI;
      ag.removeClass("hideYourself");
    };
    this.setTranslation = function (ak, aq) {
      var OX = OI;
      ab.pointerAxis = {
        px: ak,
        py: aq,
      };
      var av = ak - a9.x,
        aw = aq - a9.y;
      av -= a9.width / 2;
      aw -= a9.width / aj;
      ag.css({
        transform: a8.OBeqG("translate3d(" + av + "px, ", aw) + "px, 0px)",
      });
    };
  },
  u6 = function (a6, a7) {
    var OY = yB,
      a8 = {
        RMCLZ: function (bF, bG) {
          return bF * bG;
        },
        JwUpP: function (bF, bG) {
          return bF * bG;
        },
        bPfZb: function (bF, bG) {
          return bF * bG;
        },
        xDKgY: function (bF, bG) {
          return bF * bG;
        },
        rekTp: function (bF, bG) {
          return bF + bG;
        },
        bqdnD: "anime",
        YRHYj: function (bF, bG) {
          return bF / bG;
        },
        ukbsw: function (bF, bG, bH) {
          return bF(bG, bH);
        },
        MzCBa: "unhide",
        HtOtt: "mute",
        KcqYw: function (bF, bG) {
          return bF * bG;
        },
        eUwVK: function (bF, bG) {
          return bF - bG;
        },
        WeYLs: function (bF, bG) {
          return bF - bG;
        },
        cQEbE: "'/>\n",
        CSUhg: "\t\t\t<polo id='",
        TvKcZ: function (bF) {
          return bF();
        },
        STpMi: function (bF, bG) {
          return bF < bG;
        },
        iVkWI: "normal",
        kxRkf: function (bF, bG) {
          return bF + bG;
        },
        WyIvZ: function (bF, bG) {
          return bF > bG;
        },
        mkagZ: function (bF) {
          return bF();
        },
        BQqXg: function (bF) {
          return bF();
        },
        ZXsct: function (bF, bG) {
          return bF(bG);
        },
        dohGt: function (bF) {
          return bF();
        },
        PgAdX: function (bF, bG) {
          return bF + bG;
        },
        FjvpW: ".loader",
      };
    this.sound = new tT(a8.PgAdX("polo", a6));
    var a9,
      ab,
      ag,
      ah,
      aj,
      ak,
      aq,
      av,
      aw,
      ax,
      ay,
      az,
      aA,
      aB,
      aC,
      aD,
      aE,
      aF = this,
      aG = $("#box-polo").find(".polo[data-polo-id='" + a6 + "']"),
      aH = $("#box-loader-polo").find(".zone[data-polo-id='" + a6 + "']"),
      aI = aH.find(a8.FjvpW),
      aJ = aH.find(".bar"),
      aK = false,
      aL = a7,
      aM = "",
      aN = false,
      aO = m1.spritePolo,
      aP = b3,
      aR = 0,
      aS = false;
    this.id = a6;
    this.state = a8.iVkWI;
    var aT,
      aU,
      aV,
      aW,
      aX,
      aY,
      aZ = aG.find(".ctrl");
    this.$btcMute = aG.find(".icon-game-bt-mute");
    this.$btcSolo = aG.find(".icon-game-bt-solo");
    this.$btcStop = aG.find(".icon-game-bt-delete");
    this.pictoHoverId = null;
    this.reinit = function () {
      var OZ = OY;
      bw();
      aF.draw();
      aS = false;
      aF.pictoHoverId = null;
      aF.poloGapY = 0;
      a9 = ab = ag = 0;
      aM = ah = aj = ak = aq = av = null;
      aw = ax = ay = az = aA = aB = aC = aD = aE = false;
    };
    this.getPicto = function () {
      return ah;
    };
    this.getAssetId = function () {
      return aj;
    };
    this.getMoment = function () {
      return a9;
    };
    this.getLoop = function () {
      return ab;
    };
    this.getEnabled = function () {
      return ay;
    };
    this.getBusy = function () {
      return az;
    };
    this.getHover = function () {
      return aS;
    };
    this.getDeleting = function () {
      return aB;
    };
    this.getPlaying = function () {
      return aA;
    };
    this.getDiv = function () {
      return aG;
    };
    this.getMute = function () {
      return aC;
    };
    this.getHide = function () {
      return aE;
    };
    this.getSolo = function () {
      return aD;
    };
    this.setSolo = function (bF) {
      var P0 = OY;
      (aD = bF)
        ? aF.$btcSolo.addClass("light")
        : aF.$btcSolo.removeClass("light");
    };
    this.setLoop = function (bF) {
      ab = bF;
    };
    this.setMoment = function (bF) {
      a9 = bF;
    };
    this.setPlaying = function (bF) {
      aA = bF;
    };
    this.checkState = function () {
      aB && !aN && (TweenMax.killTweensOf(aF), aF.remonte(0, true, false));
    };
    this.habiller = function (bF, bG, bH, bI, bJ) {
      var P1 = OY;
      aF.checkState();
      ah = bF;
      aj = bF.id;
      a9 = bG;
      ak = bH.imgData;
      aq = bH.imgSprite;
      av = bH;
      bH.height = 0 == bH.version ? 380 : bH.height;
      av.cropH = bH.height * jy;
      av.cropW = bH.width * jy;
      av.cropH = bH.height * jy;
      av.drawW = a8.RMCLZ(bH.width, iq) * 2;
      av.drawH = bH.height * iq * 2;
      av.cropGap = bH.gap * jy;
      av.headWidth = bH.width;
      av.drawHeadW = bH.headWidth;
      av.cropHeadW = bH.headWidth * jy;
      av.drawHeadH = bH.headHeight;
      av.cropHeadH = a8.JwUpP(bH.headHeight, jy);
      aM = bH.color;
      aw = bH.bat;
      ag = ak.length;
      az = true;
      aJ.css({
        "background-color": aM,
      });
      aN
        ? (aw && TweenMax.killTweensOf(aF), aF.resize(), aF.mode("waiting"))
        : ((ax = true),
          TweenMax.delayedCall(bI, function () {
            var P2 = P1;
            aF.resize();
            aF.rebond(bJ);
          }));
      qh.xmlAction("append", aF);
    };
    this.rebond = function (bF) {
      var P3 = OY,
        bG = aF.drawPoloY - a8.bPfZb(hL, iq) < hJ - av.drawH,
        bH = bG ? hJ - av.drawH : aF.drawPoloY - a8.xDKgY(hL, iq);
      aF.poloGapY = bG ? h7(0, hK) * iq : aF.poloGapY;
      var bI = bG
        ? a8.rekTp(hJ - av.drawH, aF.poloGapY)
        : aF.drawPoloY - (hL / 2) * iq;
      bH = aw ? 0 - hL * iq - aF.poloGapY : bH;
      bI = aw ? 0 - aF.poloGapY : bI;
      var bJ = aF.getMute() ? "mute" : aA ? a8.bqdnD : "waiting";
      aF.mode(bJ);
      TweenMax.to(aF, bF ? 0 : 0.1, {
        drawPoloY: bH,
        ease: Quint.easeOut,
        overwrite: true,
        onComplete: () => {
          var P4 = P3;
          TweenMax.to(aF, bF ? 0 : 0.2, {
            drawPoloY: bI,
            ease: Back.easeOut,
            overwrite: true,
          });
        },
      });
      ax = false;
    };
    this.deshabiller = function (bF, bG) {
      var P5 = OY;
      ax && ((ax = false), TweenMax.killTweensOf(aF));
      aB = true;
      az = false;
      var bH = bG ? 0 : 0.3,
        bI = aw ? -i2 : hJ;
      TweenMax.to(aF, bH, {
        drawPoloY: bI,
        ease: Quint.easeIn,
        onComplete: aF.remonte,
        onCompleteParams: [0, true, bG],
        delay: bF,
        overwrite: true,
      });
      this.hideLoader();
      qh.xmlAction("remove", aF);
    };
    this.baisser = function () {
      var P6 = OY;
      aF.drawPoloY = hJ;
    };
    this.remonte = function (bF, bG, bH) {
      var P7 = OY;
      aN = true;
      if (true === bG) {
        var bI = !qA && !qy && !pI;
        ah.reactiver(bI);
        aF.reinit();
        rz();
      }
      aF.mode("normal");
      aF.drawPoloY = hJ;
      aF.drawPoloX =
        ix * aF.id * 2 +
        (poloBlocGapX * 2) / 2 -
        a8.YRHYj((av?.["drawW"] || hQ) - hQ, 2);
      aF.poloGapY = h7(0, hK) * iq;
      var bJ = hJ - hN + 75 * iq + aF.poloGapY,
        bK = bH ? 0 : 0.4,
        bL = bH ? 0 : bF;
      TweenMax.to(aF, bK, {
        drawPoloY: bJ,
        ease: Back.easeOut,
        delay: bL,
        overwrite: true,
        onComplete: function () {
          aN = false;
        },
      });
    };
    this.showLoader = function () {
      var P8 = OY;
      aK = true;
      aI.addClass("show");
      aJ.css({
        "animation-duration": h8(t5() / 1000, 2) + "s",
      });
      aJ.addClass("progress");
    };
    this.hideLoader = function () {
      var P9 = OY;
      aK && ((aK = false), aI.removeClass("show"), aJ.removeClass("progress"));
    };
    this.hideYourself = function () {
      var Pb = OY;
      (aA || az) && ((aE = true), (aR = aC ? 0.7 : aR), aF.mode("hide"));
    };
    this.stopHidingYourself = function () {
      var Pg = OY;
      (aA || az) && aF.mode(a8.MzCBa);
    };
    this.stopHidingYourselfComplete = function () {
      var Ph = OY;
      aE = false;
      aC ? aF.mode(a8.HtOtt) : aA ? aF.mode("anime") : aF.mode("waiting");
    };
    this.drawPoloX = 0;
    this.drawPoloY = 0;
    this.poloGapY = 0;
    this.resize = function () {
      var Pj = OY;
      aF.drawPoloX =
        ix * aF.id * 2 +
        (poloBlocGapX * 2) / 2 -
        ((av?.["drawW"] || hQ) - hQ) / 2;
      aF.drawPoloY = hI + aF.poloGapY;
      av &&
        ((av.drawW = av.width * iq * 2),
        (av.drawH = av.height * iq * 2),
        (av.drawHeadW = av.headWidth * iq * 2),
        (av.drawHeadH = a8.KcqYw(av.headHeight * iq, 2)),
        TweenMax.killTweensOf(aF),
        (aF.drawPoloY = a8.eUwVK(hJ, av.drawH) + aF.poloGapY),
        (aF.drawPoloY = aw ? a8.WeYLs(0, aF.poloGapY) : aF.drawPoloY));
      aG[0].style.left =
        ix * aF.id + poloBlocGapX / 2 + (iy.polo.overlapW * iq) / 2 + "px";
      aG[0].style.width = iv - iy.polo.overlapW * iq + "px";
      aH[0].style.left = aG[0].style.left;
      aH[0].style.width = iv - iy.polo.overlapW * iq + "px";
    };
    this.draw = function () {
      var Pk = OY;
      aP();
    };
    function b0() {
      var Pq = OY;
      aL.globalAlpha = 1;
      aL.drawImage(aO, 0, 0, hZ, i0, aF.drawPoloX, aF.drawPoloY, hM, hN);
    }
    function b1(bF, bG) {
      var Pv = OY;
      aL.drawImage(aO, bF, bG, i3, i4, aF.drawPoloX, aF.drawPoloY + hS, hO, hP);
    }
    function b2() {
      var Pw = OY;
      aL.globalAlpha = 0.5;
      aL.drawImage(aO, hZ, 0, hZ, i0, aF.drawPoloX, aF.drawPoloY, hM, hN);
    }
    function b3() {
      var Px = OY;
      b0();
      b1(i5, i6);
      b2();
    }
    function b4() {
      var Py = OY;
      aL.globalAlpha = 1;
      aL.save();
      if (aw) {
        aL.translate(aF.drawPoloX + av.drawW, aF.drawPoloY + av.drawH);
        aL.rotate(Math.PI);
      } else aL.translate(aF.drawPoloX, aF.drawPoloY);
      aL.drawImage(
        aq,
        av.cropGap,
        av.cropGap,
        av.cropW,
        av.cropH,
        0,
        0,
        av.drawW,
        av.drawH,
      );
      aL.restore();
    }
    function b5() {
      var Pz = OY;
      aL.save();
      if (aw) {
        aL.translate(aF.drawPoloX + av.drawW, aF.drawPoloY + av.drawH);
        aL.rotate(Math.PI);
      } else aL.translate(aF.drawPoloX, aF.drawPoloY);
      aL.drawImage(
        aq,
        3 * av.cropGap + 2 * av.cropW,
        av.cropGap,
        av.cropW,
        av.cropH,
        0,
        0,
        av.drawW,
        av.drawH,
      );
      aL.restore();
    }
    function b6() {
      b4();
      aL.globalAlpha = 0.7;
      b5();
    }
    function b7() {
      var PA = OY;
      aR = 1;
      aL.globalAlpha = aR;
      b5();
    }
    function b8() {
      var PB = OY;
      b4();
      var bH = aC ? 0.7 : 0;
      aR = aR <= bH ? bH : h8(aR - 0.1, 2);
      aL.globalAlpha = aR;
      b5();
      aR <= bH && aF.stopHidingYourselfComplete();
    }
    function b9() {
      var PC = OY;
      if (ax) b3();
      else {
        aF.anime();
        aL.globalAlpha = 1;
        aL.save();
        if (aw) {
          aL.translate(
            aF.drawPoloX + av.drawW,
            a8.rekTp(aF.drawPoloY, av.drawH),
          );
          aL.rotate(Math.PI);
        } else aL.translate(aF.drawPoloX, aF.drawPoloY);
        aL.drawImage(
          aq,
          2 * av.cropGap + av.cropW,
          av.cropGap,
          av.cropW,
          av.cropH,
          0,
          0,
          av.drawW,
          av.drawH,
        );
        aL.drawImage(
          aq,
          aV,
          aW + 1,
          av.cropHeadW,
          av.cropHeadH - 1,
          aT,
          aU + 1,
          av.drawHeadW,
          a8.WeYLs(av.drawHeadH, 1),
        );
        aL.restore();
      }
    }
    function bb() {
      var PD = OY,
        bF = rS - aX,
        bG = Math.floor(bF * bk);
      bG = bG > aY - 1 ? aY - 1 : bG;
      b0();
      b1(i5, bq[bG] * i4);
      b2();
      bG >= aY - 1 && aF.mode("normal");
    }
    function bg() {
      var PE = OY;
      if (aB) b9();
      else {
        b0();
        var bF = aF.getPupPos(hU, hV),
          bG = aF.getPupPos(hW, hX);
        aL.drawImage(aO, 0, ih, ij, ij, bF[0], bF[1], hT, hT);
        aL.drawImage(aO, 0, ih, ij, ij, bG[0], bG[1], hT, hT);
        var bH = (qD - ik.top) * 2;
        bH < aF.drawPoloY + 90 * iq * 2
          ? b1(i7, ig)
          : bH >= aF.drawPoloY + 90 * iq * 2 &&
              a8.STpMi(bH, aF.drawPoloY + 130 * iq * 2)
            ? b1(i7, ib)
            : bH >= aF.drawPoloY + 170 * iq * 2
              ? b1(i7, i9)
              : b1(i7, i8);
      }
    }
    function bh() {
      bg();
      b2();
    }
    function bj() {
      bg();
    }
    this.mode = function (bF) {
      var PF = OY;
      if (bF != aF.state) {
        TweenMax.killTweensOf(bx);
        aF.state = bF;
        switch (aF.state) {
          case a8.iVkWI:
            aP = b3;
            bw();
            break;
          case "cligne":
            aP = bb;
            break;
          case "regarde":
            aP = bh;
            break;
          case "hover":
            aP = bj;
            break;
          case "waiting":
            aP = b4;
            break;
          case a8.bqdnD:
            aP = b9;
            break;
          case "mute":
            aP = b6;
            break;
          case "hide":
            aP = b7;
            break;
          case "unhide":
            aP = b8;
        }
      }
    };
    this.anime = function () {
      var bF = s8;
      s2 && ag == s9 && (bF += sb);
      aV = ak[(bF = (bF = bF >= ag - 1 ? ag - 1 : bF) < 0 ? 0 : bF)][0] * jy;
      aW = ak[bF][1] * jy;
      aT = ak[bF][2] * iq * 2;
      aU = ak[bF][3] * iq * 2;
    };
    this.getPupPos = function (bF, bG) {
      var PG = OY,
        bH = (qC - ik.left) * 2,
        bI = (qD - ik.top) * 2,
        bJ = bH - bF - aF.drawPoloX - hT / 2,
        bK = bI - bG - aF.drawPoloY - hT / 2,
        bL = Math.atan2(bK, bJ);
      return [
        a8.kxRkf(a8.KcqYw(hY, Math.cos(bL)), aF.drawPoloX + bF),
        hY * Math.sin(bL) + (aF.drawPoloY + bG),
      ];
    };
    var bk = 0,
      bq = [],
      bv = [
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
    function bw() {
      var PH = OY,
        bF = h6(7) + 2;
      TweenMax.delayedCall(bF, bx);
    }
    function bx() {
      var PI = OY;
      aX = gR();
      var bF = h6(bv.length - 1);
      bq = bv[bF];
      aY = bq.length;
      bk = aY / (36 * aY);
      aF.mode("cligne");
    }
    var by = 0,
      bz = 0,
      bA = 0,
      bB = 0;
    this.activerClick = function () {
      var PJ = OY;
      "vTsrf" !== "lcepc"
        ? !ay &&
          ((ay = true),
          aG[0].addEventListener(j8.down, aF.touchStart),
          aF.activerCtrl())
        : (aw(ax, !ay),
          az(aA, !aB),
          aC(aD, !aE),
          aF.removeClass("mode-replay"),
          aG.removeClass("pointerlock"));
    };
    this.desactiverClick = function () {
      var PK = OY;
      ay &&
        ((ay = false),
        TweenMax.killTweensOf(aF.touchLong),
        aG[0].removeEventListener(j8.down, aF.touchStart),
        aG[0].removeEventListener(j8.move, aF.touchMove),
        aG[0].removeEventListener(j8.up, aF.touchEnd),
        aF.desactiverCtrl());
    };
    this.touchStart = function (bF) {
      var PL = OY;
      bF.preventDefault();
      0;
      var bG = "targetTouches" in bF ? bF.targetTouches[0] : bF;
      by = bz = bG.pageX;
      bA = bB = bG.pageY;
      TweenMax.delayedCall(0.25, aF.touchLong, [bF]);
      aG[0].removeEventListener(j8.down, aF.touchStart);
      aG[0].addEventListener(j8.move, aF.touchMove);
      aG[0].addEventListener(j8.up, aF.touchEnd);
    };
    this.touchMove = function (bF) {
      var PM = OY;
      bF.preventDefault();
      var bG = "targetTouches" in bF,
        bH = bG ? bF.targetTouches[0] : bF,
        bI = bG ? 60 : 20,
        bJ = bG ? 60 : 20;
      bz = bH.pageX;
      ((a8.WyIvZ((bB = bH.pageY), bA + bJ) && Math.abs(bz - by) < bI) ||
        (aw && bB < bA - bJ && Math.abs(bz - by) < bI)) &&
        (TweenMax.killTweensOf(aF.touchLong), r3(aF));
    };
    this.touchLong = function (bF) {
      var PN = OY;
      bF.preventDefault();
      TweenMax.killTweensOf(aF.touchLong);
      aD = true;
      r6();
      aF.$btcSolo.addClass("light");
    };
    this.touchEnd = function (bF) {
      var PO = OY;
      bF.preventDefault();
      0;
      TweenMax.killTweensOf(aF.touchLong);
      aG[0].removeEventListener(j8.move, aF.touchMove);
      aG[0].removeEventListener(j8.up, aF.touchEnd);
      aG[0].addEventListener(j8.down, aF.touchStart);
      if (aD) {
        1 == rb() ? rg() : aF.mute();
        aD = false;
        aF.$btcSolo.removeClass("light");
      } else aF.switchMute();
    };
    this.activerCtrl = function () {
      var PP = OY;
      aZ.addClass("visible").on(j8.down, hH);
      aF.$btcMute.on(j8.down, bC);
      aF.$btcSolo.on(j8.down, bE);
      aF.$btcStop.on(j8.down, bD);
    };
    this.desactiverCtrl = function () {
      var PQ = OY;
      aZ.removeClass("visible").off();
      aF.$btcMute.off().removeClass("light");
      aF.$btcSolo.off().removeClass("light");
      aF.$btcStop.off().removeClass("light");
    };
    function bC(bF) {
      var PR = OY;
      hz(bF) && bF.preventDefault();
      if (aD) {
        1 == rb() ? rg() : aF.mute();
        aD = false;
      } else aF.switchMute();
      aC || aD || rh();
    }
    function bD(bF) {
      hz(bF) && bF.preventDefault();
      r3(aF);
    }
    function bE(bF) {
      var PS = OY;
      hz(bF) && bF.preventDefault();
      aD
        ? ((aD = false), r8(aF))
        : "auNfv" !== "XfwmN"
          ? ((aD = true), r7(aF))
          : (ax.addClass("visible").on(ay.down, az),
            aA.$btcMute.on(aB.down, aC),
            aD.$btcSolo.on(aE.down, aF),
            aG.$btcStop.on(aH.down, aI));
    }
    this.playSound = function () {
      var PT = OY;
      aA = true;
      this.sound.play();
      ab++;
    };
    this.stopSound = function (bF) {
      var PU = OY;
      aA = false;
      this.sound.stop(bF);
    };
    this.mute = function () {
      var PV = OY;
      aC = true;
      !aE &&
        ("lAiIp" !== "ROxjT"
          ? (aF.mode("mute"), aF.$btcMute.addClass("light"))
          : a7.off().removeClass("enable"));
      aF.sound.mute();
      qh.xmlAction("mute", aF);
    };
    this.unmute = function () {
      var PW = OY;
      aC = false;
      !aE &&
        (aA ? this.mode("anime") : this.mode("waiting"),
        aF.$btcMute.removeClass("light"));
      this.sound.unmute();
      qh.xmlAction("unmute", aF);
    };
    this.switchMute = function () {
      var PX = OY;
      aC ? aF.unmute() : aF.mute();
    };
    this.hitTest = function (bF, bG) {
      var PY = OY,
        bH = (bF - ik.left) * 2,
        bI = (bG - ik.top) * 2,
        bJ = (iw * 2) / 2;
      return (
        bH > aF.drawPoloX + bJ &&
        bH < aF.drawPoloX + hM - bJ &&
        bI > aF.drawPoloY &&
        bI < ik.height * 2
      );
    };
    this.hitTestPicto = function (bF) {
      var PZ = OY;
      return (
        !az &&
        !aB &&
        aF.hitTest(Math.round(bF.pointerAxis.px), Math.round(bF.pointerAxis.py))
      );
    };
    this.rollover = function () {
      var Q0 = OY;
      !aS && ((aS = true), aF.mode("hover"));
    };
    this.rollout = function (bF) {
      var Q1 = OY;
      if (!!hz(bF) && bF) {
        aS = false;
        aF.mode("normal");
      } else aS && ((aS = false), aF.mode("regarde"));
    };
    this.resize();
    this.reinit();
  },
  u7 = null,
  u8 = null,
  u9 = null,
  ub = 0,
  ug = {};
function uh() {
  var Q2 = yB,
    a6 = {
      ZnSqZ: "tab-",
    };
  mW();
  if ($(this).hasClass("active")) u7.$scrollbox.scrollTop(0);
  else uj($(this).attr("id").replace(a6.ZnSqZ, ""));
}
function uj(a6, a7) {
  var Q3 = yB,
    a8 = {
      ipzeJ: "show",
      teICr: "top50",
    };
  mW();
  u7.$scrollbox.find(".spinner-box").removeClass("spin");
  u7.$scrollbox.find(".spinner-box").hide();
  u7.$boxinfo.empty();
  u7.$pop.find(".tabbox .tab").removeClass("active");
  (u2 = u7.$pop.find(".tabbox .tab#tab-" + a6)).addClass("active");
  uv();
  u7.$pop.find(".pagebox").removeClass("show");
  (u4 = u7.$pop.find(".pagebox#box-" + a6)).addClass(a8.ipzeJ);
  switch (a6) {
    case "latest":
      v1();
      break;
    case a8.teICr:
      uq("day");
      break;
    case "search":
      vz();
      uq("name");
      break;
    case "mixlist":
      uq("mymix");
      break;
    case "modio":
      w8(a7);
      break;
    case "modbox":
      wE();
  }
}
function uk() {
  var Q4 = yB;
  mW();
  if ($(this).hasClass("active")) u7.$scrollbox.scrollTop(0);
  else uq($(this).attr("id").replace("bt-", ""));
}
function uq(a6) {
  var Q5 = yB,
    a7 = {
      eGSRz: function (ab) {
        return ab();
      },
      PQmZA: function (ab) {
        return ab();
      },
    };
  mW();
  u7.$pop.find(".tab-filter .bt").removeClass("active");
  (u3 = u7.$pop.find(".tab-filter .bt#bt-" + a6)).addClass("active");
  if (nZ && nZ.isOpen()) {
    if (["day", "week", "month", "year"].includes(a6)) {
      uv();
      v6();
    } else {
      if (["name", "title", "dedi"].includes(a6)) {
        uv();
        vq();
      } else ["mymix", "myfav"].includes(a6) && (uv(), vB());
    }
  }
  if (o0 && o0.isOpen()) {
    if ("filter-best" == a6) {
      uv();
      wB();
    } else {
      if ("filter-all" == a6) {
        uv();
        wA();
      } else {
        if ("filter-count" == a6) {
          uv();
          wC();
        } else {
          if ("filter-installed" == a6) {
            if (iD) return (ky(), false);
            uv();
            wD();
          }
        }
      }
    }
  }
}
function uv() {
  var Q6 = yB;
  u7 &&
    u7.$boxline &&
    (u7.$scrollbox.scrollTop(0),
    uD(u8),
    ux(),
    u7.$boxline.empty(),
    u7.$boxinfo.empty(),
    u7.find(".boxtop").remove());
}
function uw() {
  var Q7 = yB,
    a6 = {
      zcheG: ".box-action",
    };
  u8 = null;
  u7.$boxline.find(".line").on(j8.down, uG);
  u7.$boxline.find(".line").on(j8.up, uH);
  u7.$boxline.find(a6.zcheG).on(j8.down, hH);
  u7.$boxline.find(".box-action").on(j8.up, hH);
  u7.bindLines();
}
function ux() {
  var Q8 = yB;
  u7.$boxline.find(".line").off();
  u7.$boxline.find(".line .box-action").off();
  u7.$boxline.find(".line .box-action .bt").off();
}
function uy(a6) {
  var Q9 = yB;
  a6.off();
  a6.find(".box-action").off();
  a6.find(".box-action .bt").off();
}
function uz() {
  var Qb = yB;
  return u2 && u2.length ? u2.attr("id").replace("tab-", "") : "";
}
function uA() {
  var Qg = yB;
  return u4.find(".tab-filter").length && u3 && u3.length
    ? u3.attr("id").replace("bt-", "")
    : "";
}
function uB(a6) {
  var Qh = yB,
    a7 = {
      QIaEU: function (ab, ag) {
        return ab(ag);
      },
    },
    a8 = $(a6),
    a9 = null !== u8 ? u8.index() : -1;
  uC(u8);
  a9 != a8.index() && uC(a8);
}
function uC(a6) {
  var Qj = yB;
  if (null !== a6)
    a6.hasClass("animateOpen")
      ? (a6
          .removeClass("animateOpen")
          .addClass("animateClose")
          .one(iF, function () {
            var Qk = Qj;
            a6.removeClass("animateClose");
          }),
        (u8 = null))
      : (a6.removeClass("animateClose").addClass("animateOpen"), (u8 = a6));
}
function uD(a6) {
  var Qm = yB;
  null !== a6 &&
    (a6.removeClass("animateOpen").removeClass("animateClose"), (u8 = null));
}
function uE(a6) {
  var Qq = yB;
  a6.addClass("spin");
  a6.find("svg use").attr("xlink:href", "#ic-loader");
  u7.$scrollbox
    .find(".spinner-box")
    .find("svg use")
    .attr("xlink:href", "#ic-loader");
  u7.$scrollbox.find(".spinner-box").addClass("spin");
  u7.$scrollbox.find(".spinner-box").show();
}
function uF(a6, a7) {
  var Qv = yB,
    a8 = {
      PAmEL: "spin",
    };
  a6.removeClass("spin");
  a6.find("svg use").attr("xlink:href", a7);
  u7.$scrollbox.find(".spinner-box").removeClass(a8.PAmEL);
  u7.$scrollbox.find(".spinner-box").hide();
}
function uG(a6) {
  var Qw = yB,
    a7 = $(a6.currentTarget).parent().parent();
  ub = a7.scrollTop();
  u9 = $(a6.currentTarget);
}
function uH(a6) {
  var Qx = yB;
  u9 &&
    $(a6.currentTarget).parent().parent().scrollTop() == ub &&
    u9.attr("data-key") == $(a6.currentTarget).attr("data-key") &&
    uB(a6.currentTarget);
  u9 = null;
}
function uI(a6, a7, a8) {
  var Qy = yB,
    a9 = {
      OeLoX: function (ak, aq) {
        return ak(aq);
      },
    };
  if (hy(ug[a8])) return !a7 || a6;
  var ab = 60 * a6,
    ag = new Date(),
    ah = ug[a8].getTime() - ag.getTime(),
    aj = Math.round(Math.abs(ah / 1000));
  return true === a7 ? gQ(1000 * (ab - aj)) : aj >= ab;
}
function uJ(a6, a7, a8) {
  var Qz = yB,
    a9 = {
      PMJwB: function (aq, av, aw, ax) {
        return aq(av, aw, ax);
      },
    };
  for (var ab = "", ag = [], ah = 0, aj = a6.length; ah < aj; ah++) {
    var ak = a6[ah];
    ag.push(ak);
    ab += a7(ak, ah, a8);
  }
  return [ab, ag];
}
var uK = null,
  uL = null,
  uM = false,
  uN = {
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
function uO() {
  var QA = yB,
    a6 = {
      OjTPM: ".pagebox .tab-filter .bt",
      pygug: "#tab-top50",
    };
  nZ.$pop = nZ.find(".poplist");
  nZ.$bck = nZ.find(".bac");
  nZ.$bck.fadeIn = function () {
    var QB = QA;
    this.addClass("animateFadeIn");
  };
  nZ.$bck.fadeOut = function () {
    var QC = QA;
    "EYLte" !== "EYLte"
      ? ((aq = true),
        (av = true),
        (aw = ax[(ay = az)]).prepareVideo(aA),
        (aB = aC - 1))
      : this.addClass("animateFadeOut").one(iF, function (a8) {
          var QD = QC;
          $(a8.target).removeClass("animateFadeIn animateFadeOut");
        });
  };
  nZ.$scrollbox = nZ.$pop.find(".scrollbox");
  nZ.$boxinfo = nZ.$scrollbox.find(".boxinfo");
  nZ.$boxline = nZ.$scrollbox.find(".boxline");
  nZ.find(".tabbox .tab").on(j8.down, uh);
  nZ.find(a6.OjTPM).on(j8.down, uk);
  nZ.find("form[name=form-search-mix]").on("submit", vq);
  nZ.find(".pagebox#box-search .bt.search").on(j8.down, vq);
  nZ.bindLines = function () {
    var QE = QA;
    "YFpjP" === "YFpjP"
      ? (nZ.$boxline.find(".bt.watch").on(j8.down, uT),
        nZ.$boxline.find(".bt.share").on(j8.down, uU),
        nZ.$boxline.find(".bt.link").on(j8.down, uV),
        nZ.$boxline.find(".bt.fav").on(j8.down, uW),
        nZ.$boxline.find(".bt.delete").on(j8.down, uX),
        nZ.$boxline.find(".bt.download").on("click", uZ))
      : a8(null, a9);
  };
  nZ.close = uR;
  o3 = $("#tab-latest");
  o4 = $(a6.pygug);
  o5 = $("#tab-search");
  o6 = $("#tab-mixlist");
}
function uP(a6, a7, a8) {
  var QF = yB,
    a9 = {
      gpBCX: function (ah, aj) {
        return ah(aj);
      },
      ZWHGu: function (ah) {
        return ah();
      },
      WfydC: "#ic-network-off",
      iNXec: "svg use",
    };
  u7 = nZ;
  tk();
  uM = true === a8;
  nZ.addClass("show");
  nZ.$bck.fadeIn();
  a7 ? uQ() : nZ.$pop.addClass("open").one(iF, uQ);
  !iU &&
    (o3.find("svg use").attr("xlink:href", "#ic-network-off"),
    o4.find("svg use").attr("xlink:href", a9.WfydC),
    o5.find(a9.iNXec).attr("xlink:href", a9.WfydC));
  if ("mixlist" == a6 || !iU || n5()) {
    delete ug.mymix;
    uj("mixlist");
  } else uj("top50" == a6 ? "top50" : "latest");
}
function uQ() {
  var QG = yB,
    a6 = {
      pFjZw: ".pagebox#box-search input#input-search",
      xwJMI: "blur",
    };
  tq();
  oj.removeSpinner();
  nZ.$pop.addClass("opened");
  nZ.$bck.on(j8.down, nZ.close);
  nZ.find(".pagebox#box-search input#input-search").on(j8.down, function (a7) {
    var QH = QG;
    a7.stopPropagation();
    $(this).parent().find(".input-loader").addClass("spin").show();
  });
  nZ.find(".pagebox#box-search input#input-search").on("input", function () {
    var QI = QG;
    $(this).parent().find(".input-loader").removeClass("spin").hide();
  });
  nZ.find(a6.pFjZw).on("focus", function () {
    var QJ = QG;
    $(this).parent().find(".input-loader").removeClass("spin").hide();
  });
  nZ.find(".pagebox#box-search input#input-search").on(a6.xwJMI, function () {
    var QK = QG;
    $(this).parent().find(".input-loader").removeClass("spin").hide();
  });
}
function uR() {
  var QL = yB,
    a6 = {
      xUVXG: ".pagebox#box-search input#input-search",
    };
  u7 = null;
  tk();
  nZ.$bck.off();
  nZ.$bck.fadeOut();
  nZ.find(a6.xUVXG).off();
  nZ.$pop.removeClass("opened").addClass("close").one(iF, uS);
}
function uS() {
  var QM = yB,
    a6 = {
      WOBDb: function (a7, a8, a9) {
        return a7(a8, a9);
      },
    };
  uD(u8);
  nZ.$pop.removeClass("open close");
  nZ.removeClass("show");
  $(".poplist .tab", nZ).removeClass("active");
  u2 = null;
  u4 = null;
  u3 = null;
  mW();
  tq();
}
function uT(a6) {
  tO(() => {
    xJ(a6);
  });
}
function uU(a6) {
  var QN = yB,
    a7 = {
      DQCkX: function (ab, ag) {
        return ab(ag);
      },
    };
  a6.stopPropagation();
  var a8 = $(this),
    a9 = a8.parent().parent().attr("data-key").replace("mix-", "");
  if (hz((uL = vL(a9)))) lB("global", a8);
  else {
    oW.open(lN("pop.notFoundText"), lN("pop.notFoundTitle"), [lN("bt.ok")], []);
    mE.reset();
  }
}
function uV(a6) {
  var QO = yB,
    a7 = {
      epzyP: function (ab, ag) {
        return ab(ag);
      },
      OtEUY: function (ab, ag, ah) {
        return ab(ag, ah);
      },
    };
  a6.stopPropagation();
  var a8 = $(this),
    a9 = a8.parent().parent().attr("data-key").replace("mix-", "");
  if (hz((uL = vL(a9)))) lB("clipboard", a8);
  else {
    oW.open(lN("pop.notFoundText"), lN("pop.notFoundTitle"), [lN("bt.ok")], []);
    mE.reset();
  }
}
function uW(a6) {
  var QP = yB,
    a7 = {
      NbLNH: "fav-",
      HiELP: function (aj, ak) {
        return aj == ak;
      },
      oWIfv: "isfavoris",
      JBLLd: function (aj, ak) {
        return aj(ak);
      },
    };
  a6.stopPropagation();
  var a8 = $(this).parent().parent(),
    a9 = a8.attr("data-key"),
    ab = a9.replace("mix-", ""),
    ag = a9.replace("mix-", a7.NbLNH),
    ah = vL(ab);
  if (hz(ah)) {
    if (vG(ah)) {
      a8.removeClass("isfavoris");
      pB.deleteMix(ag);
      if (a7.HiELP("myfav", uA())) {
        {
          uy(a8);
          uD(a8);
          a8.remove();
        }
      }
    } else {
      a8.addClass(a7.oWIfv);
      pB.saveMix(ah, true);
      o6.find("svg use").attr("xlink:href", "#ic-rate");
      o6.removeClass("animateFavIcon")
        .addClass("animateFavIcon")
        .one(iF, function () {
          var QR = QP;
          o6.find("svg use").attr("xlink:href", "#ic-mixlist");
          o6.removeClass("animateFavIcon");
        });
    }
  } else
    kB({
      error: lN("pop.notFoundTitle"),
    });
}
function uX(a6) {
  var QS = yB,
    a7 = {
      hwGpB: function (ag, ah) {
        return ag(ah);
      },
      VuWYj: function (ag, ah) {
        return ag != ah;
      },
      lEyEM: function (ag, ah) {
        return ag !== ah;
      },
      lFyIN: function (ag, ah) {
        return ag === ah;
      },
      kKYVk: function (ag, ah) {
        return ag(ah);
      },
      GitrE: "mix-",
      adKBO: "pop.deleteText",
      pjuvV: "bt.yes",
      gLzvQ: "pop.deleteTitle",
    };
  a6.stopPropagation();
  var a8 = $(this),
    a9 = a8.parent().parent(),
    ab = vL(a9.attr("data-key").replace(a7.GitrE, ""));
  mE.add(a8);
  ab.online
    ? iU
      ? oW.open(
          lN(a7.adKBO),
          lN("pop.deleteTitle"),
          [lN(a7.pjuvV), lN("bt.no")],
          [
            function () {
              var QT = QS;
              {
                uY(a8, a9, ab);
                oW.close();
              }
            },
            function () {
              var QU = QS;
              tq();
              mE.reset();
              oW.close();
            },
          ],
        )
      : oW.open(
          lN("pop.noNetworkText"),
          lN("pop.noNetworkTitle"),
          [lN("bt.ok")],
          [
            function () {
              var QV = QS;
              tq();
              mE.reset();
              oW.close();
            },
          ],
        )
    : oW.open(
        lN("pop.deleteText"),
        lN(a7.gLzvQ),
        [lN("bt.yes"), lN("bt.no")],
        [
          function () {
            var QW = QS;
            if (a7.lFyIN("sCWYL", "sCWYL")) {
              uY(a8, a9, ab);
              oW.close();
            } else return a7.VuWYj(null, a8) && a7.lEyEM("undefined", a9);
          },
          function () {
            var QX = QS,
              ag = {
                IysKb: "#ic-eye",
              };
            {
              tq();
              mE.reset();
              oW.close();
            }
          },
        ],
      );
}
function uY(a6, a7, a8) {
  var QZ = yB,
    a9 = {
      ThFlL: "mix",
      eiuoH: function (ah, aj) {
        return ah === aj;
      },
      uWfuS: function (ah, aj, ak, aq) {
        return ah(aj, ak, aq);
      },
      VLVSk: function (ah, aj) {
        return ah + aj;
      },
      NglKj: function (ah, aj) {
        return ah(aj);
      },
      BmTrv: "POST",
    };
  if (pB.deleteMix("mix-" + a8.id)) {
    pB.deleteMix(a9.VLVSk("fav-", a8.id));
    uy(a7);
    uD(a7);
    a7.addClass("bckFlash2").one(iF, function (ah) {
      var R0 = QZ;
      $(ah.target).remove();
    });
    var ab = pB.getMixlist().length;
    ab <= 5 && nZ.$scrollbox.scrollTop(0);
    0 == ab && nZ.$boxinfo.html(lN("txt.mixlistEmpty"));
  } else
    oW.open(
      lN("pop.deleteBugText"),
      lN("pop.notFoundTitle"),
      [lN("bt.ok")],
      [],
    );
  tq();
  mE.reset();
  var ag = k7();
  ag.uuids = jF();
  ag.mixid = a8.id;
  a8.online &&
    $.ajax({
      type: a9.BmTrv,
      url: iM + "ph4/api.php?q=delete-mix",
      data: ag,
      dataType: "json",
      crossdomain: true,
      success: function (ah) {
        var R1 = QZ;
        kg(ah);
        "success" == ah.state
          ? yb(a9.ThFlL, "delete_db", a8.id)
          : yb("mix", "delete_db_failed", a8.id);
      },
      error: function (ah) {
        var R2 = QZ;
        a9.eiuoH("UfWTi", "UfWTi")
          ? yb("mix", "delete_db_error", a8.id)
          : a9.cordova &&
            "object" == typeof ab &&
            ag.setPreferredEdges(
              ["top", "bottom"],
              function () {},
              function (ak) {},
            );
      },
    });
}
function uZ(a6) {
  var R3 = yB,
    a7 = {
      qJhIu: "download",
      aIUtD: function (ab, ag) {
        return ab(ag);
      },
    };
  a6.stopPropagation();
  if (iD) return (ky(), false);
  var a8 = $(this),
    a9 = a8.parent().parent().attr("data-key").replace("mix-", "");
  hz((uL = vL(a9)))
    ? jV()
      ? lb()
      : lB(a7.qJhIu, a8)
    : oW.open(
        lN("pop.notFoundText"),
        lN("pop.notFoundTitle"),
        [lN("bt.ok")],
        [
          function () {
            var R4 = R3;
            mE.reset();
            oW.close();
          },
        ],
      );
}
var v0 = false;
function v1() {
  var R5 = yB,
    a6 = {
      lfblh: function (a8) {
        return a8();
      },
      cRBvy: function (a8, a9) {
        return a8 == a9;
      },
      kTpuB: "xlink:href",
      sXSnJ: function (a8, a9) {
        return a8(a9);
      },
    };
  if (v0) return false;
  if (!iU)
    return (
      nZ.$scrollbox
        .find(".spinner-box")
        .removeClass("spin")
        .show()
        .find("svg use")
        .attr(a6.kTpuB, "#ic-network-off"),
      nZ.$boxinfo.html(lN("pop.noNetworkText")),
      false
    );
  if (!uI(1, false, "latest")) return (v4(), false);
  v0 = true;
  uE(o3);
  var a7 = k7();
  a7.v = px.version;
  $.ajax({
    type: "GET",
    url: iM + "ph4/api.php?q=live",
    data: a7,
    dataType: "json",
    crossdomain: true,
    success: function (a8) {
      var R6 = R5;
      kg(a8);
      v2();
      if (a6.cRBvy("success", a8.state)) {
        ug.latest = new Date();
        uN.totalNbMix = a8.total;
        uN.latest = a8.mixlist;
        uN.latest.map(function (a9) {
          var R7 = R6;
          a9.mymix = false;
          a9.dateQuery = a8.created;
        });
        v4();
        null == localStorage.getItem("visit_mixlist") &&
          (localStorage.setItem("visit_mixlist", true), kR());
      } else v3();
    },
    error: function (a8) {
      v3();
    },
  });
}
function v2() {
  v0 = false;
  uF(o3, "#ic-live");
}
function v3() {
  var R8 = yB,
    a6 = {
      tnmII: function (a7, a8) {
        return a7(a8);
      },
    };
  v2();
  nZ.isOpen() &&
    o3.hasClass("active") &&
    oW.open(lN("pop.noCoServerText"), lN("pop.noCoServerTitle"), [lN("bt.ok")]);
}
function v4() {
  var R9 = yB;
  if (nZ.isOpen() && o3.hasClass("active")) {
    var a6 = uJ(uN.latest, vE, "latest");
    nZ.$boxline.html(a6[0]);
    uN.totalNbMix > 0
      ? nZ.$boxinfo.html(
          lN("txt.latestMixInfo")
            .replace("%{mix_total}", h9(uN.totalNbMix))
            .replace("%{version_name}", px.name),
        )
      : nZ.$boxinfo.html(lN("txt.latestMixInfo").split("<br>")[0]);
    uw();
  }
}
var v5 = false;
function v6() {
  var Rb = yB,
    a6 = {
      UeIld: "pop.noNetworkText",
      bABYt: "json",
    };
  if (v5) return false;
  if (!iU)
    return (
      nZ.$scrollbox
        .find(".spinner-box")
        .removeClass("spin")
        .show()
        .find("svg use")
        .attr("xlink:href", "#ic-network-off"),
      nZ.$boxinfo.html(lN(a6.UeIld)),
      false
    );
  if (!uI(10, false, "top50")) return (v9(), false);
  v5 = true;
  uE(o4);
  var a9 = k7();
  a9.v = px.version;
  $.ajax({
    type: "GET",
    url: iM + "ph4/api.php?q=top",
    data: a9,
    dataType: a6.bABYt,
    crossdomain: true,
    success: function (ab) {
      var Rg = Rb;
      kg(ab);
      if ("success" == ab.state) {
        v7();
        uN.top50 = {
          day: ab.listDay,
          week: ab.listWeek,
          month: ab.listMonth,
          year: ab.listYear,
        };
        uN.top50.day.map((ag) => (ag.mymix = false));
        uN.top50.week.map((ag) => (ag.mymix = false));
        uN.top50.month.map((ag) => (ag.mymix = false));
        uN.top50.year.map((ag) => (ag.mymix = false));
        v9();
        uF(o4, "#ic-trophy");
      } else v8();
    },
    error: function (ab) {
      v8();
    },
  });
}
function v7() {
  var Rh = yB;
  v5 = false;
  uF(o4, "#ic-trophy");
  ug.top50 = new Date();
}
function v8() {
  var Rj = yB;
  v7();
  nZ.isOpen() &&
    o4.hasClass("active") &&
    nZ.$boxinfo.html(lN("pop.noCoServerText"));
}
function v9() {
  var Rk = yB,
    a6 = {
      mIsTY: "week",
    };
  if (nZ.isOpen() && o4.hasClass("active")) {
    var a7 = uA(),
      a8 = [];
    if ("day" == a7) {
      a8 = uJ(uN.top50.day, vD);
      nZ.$boxline.html(a8[0]);
      uN.top50.day = a8[1];
    } else {
      if (a6.mIsTY == a7) {
        a8 = uJ(uN.top50.week, vD);
        nZ.$boxline.html(a8[0]);
        uN.top50.week = a8[1];
      } else {
        if ("month" == a7) {
          a8 = uJ(uN.top50.month, vD);
          nZ.$boxline.html(a8[0]);
          uN.top50.month = a8[1];
        } else
          "year" == a7 &&
            ((a8 = uJ(uN.top50.year, vD)),
            nZ.$boxline.html(a8[0]),
            (uN.top50.year = a8[1]));
      }
    }
    nZ.$boxinfo.html(lN("txt.top50Info"));
    uw();
  }
}
var vb = false,
  vg = "",
  vh = "",
  vj = false;
function vk() {
  var Rm = yB;
  uK &&
    !uK.mymix &&
    iU &&
    ((vj = true),
    nZ.find("#tab-search").trigger(j8.down),
    nZ.find("form[name=form-search-mix] #input-search").val(uK.name),
    nZ.find("form[name=form-search-mix] .bt").trigger(j8.down),
    xG());
}
function vq() {
  var Rq = yB,
    a6 = {
      PmBoY: "spin",
      bGeMs: function (aj, ak) {
        return aj == ak;
      },
    };
  mW();
  if (vb) return false;
  iU ||
    nZ.$scrollbox
      .find(".spinner-box")
      .removeClass(a6.PmBoY)
      .show()
      .find("svg use")
      .attr("xlink:href", "#ic-network-off");
  var a7 = nZ.$pop.find("form #input-search"),
    a8 = uA(),
    a9 = a7.val(),
    ab = "";
  if (a9.includes("incredibox.com/mix/")) {
    ab = a9.replace("https://", "").replace("http://", "").replace("www.", "");
    a7.val(ab);
    ab = ab.replaceAll(".", "-").replaceAll("/", "-");
  } else ab = hh((ab = a7.val().substr(0, 26)));
  var ag = ab.split(" ").join(""),
    ah = gy.search;
  if ("" == ag) {
    vh = "";
    vA();
  } else {
    if (vh == ab.toLowerCase() && a6.bGeMs(vg, a8));
    else {
      if (ah.test(ag)) l6(a7);
      else {
        if (iU) {
          vh = ab.toLowerCase();
          vg = a8;
          uE(o5);
          mE.add(nZ.$pop.find(".bt.search"));
          vw(ab, a8);
        } else
          oW.open(lN("pop.noNetworkText"), lN("pop.noNetworkTitle"), [
            lN("bt.ok"),
          ]);
      }
    }
  }
}
function vv() {
  var Rv = yB,
    a6 = {
      HHLZu: "active",
      CaCss: "search",
    };
  if (o5.hasClass(a6.HHLZu)) {
    {
      var a7 = uJ(uN.search, vE, a6.CaCss);
      nZ.$boxline.html(a7[0]);
      uw();
    }
  }
}
function vw(a6, a7) {
  var Rw = yB,
    a8 = k7();
  a8.v = px.version;
  a8.uuids = jF();
  a8.str = encodeURIComponent(a6);
  a8.f = encodeURIComponent(a7);
  vj && ((a8.djmixes = uK.id), (vj = false));
  $("#mixlist .poplist #list-search .spinner-box").show();
  vb = true;
  vA();
  $.ajax({
    type: "GET",
    url: iM + "ph4/api.php?q=mix-search",
    data: a8,
    dataType: "json",
    crossdomain: true,
    success: function (a9) {
      var Rx = Rw;
      kg(a9);
      if ("success" == a9.state) {
        vx();
        var ab =
          a9.mixlist.length <= 1 && hz(lN("txt.result.one"))
            ? lN("txt.result.one")
            : lN("txt.result.other");
        nZ.$boxinfo.html(ab.replace("%{count}", a9.mixlist.length));
        a9.mixlist.length &&
          (a9.mixlist.forEach(function (ag, ah) {
            var Ry = Rx;
            ag.dateQuery = a9.now;
          }),
          (uN.search = a9.mixlist),
          vv());
      } else vy();
    },
    error: function (a9) {
      var Rz = Rw,
        ab = {
          fwKrI: "fadeIn",
          vycyQ: function (ag) {
            return ag();
          },
        };
      vy();
    },
  });
}
function vx() {
  var RB = yB;
  vb = false;
  uF(o5, "#ic-search");
  mE.reset();
}
function vy() {
  var RC = yB,
    a6 = {
      HlfLa: "active",
    };
  vx();
  nZ.isOpen() &&
    o5.hasClass(a6.HlfLa) &&
    oW.open(lN("pop.noCoServerText"), lN("pop.noCoServerTitle"), [lN("bt.ok")]);
}
function vz() {
  var RD = yB,
    a6 = {
      fpTdR: function (a7, a8) {
        return a7(a8);
      },
      MkGcd: "#box-search #input-search",
    };
  vg = "";
  vh = "";
  $(a6.MkGcd).val("");
}
function vA() {
  var RE = yB;
  uv();
  uN.search = [];
}
function vB() {
  var RF = yB;
  pB.getMixlist().length || pB.getFavlist(true).length
    ? vC()
    : nZ.$boxinfo.html(lN("txt.mixlistEmpty"));
}
function vC() {
  var RG = yB,
    a6 = {
      yJXhZ: function (ah, aj) {
        return ah > aj;
      },
      yHKSV: function (ah, aj) {
        return ah == aj;
      },
    };
  if (nZ.isOpen() && o6.hasClass("active")) {
    var a7 = uA(),
      a8 = [];
    if ("mymix" == a7) {
      var a9 = pB.getMixlist();
      if (a9.length) {
        a8 = uJ(a9, vE, "mymix");
        nZ.$boxline.html(a8[0]);
        if (iU)
          nZ.$boxinfo.html(lN("txt.mixlistInfo").replace("%{date_time}", 2));
        else {
          nZ.$scrollbox
            .find(".spinner-box")
            .removeClass("spin")
            .show()
            .find("svg use")
            .attr("xlink:href", "#ic-network-off");
          nZ.$boxinfo.html(lN("txt.mixlistNoCo"));
        }
        uI(2, false, "mymix") && !n5() && pB.getStatMixOnline();
        if (uM) {
          uM = false;
          var ab = nZ.$boxline.find(".line").first();
          ab.addClass("bckFlash").one(iF, function () {
            var RH = RG;
            ab.removeClass("bckFlash");
          });
        }
      }
    } else {
      if (a6.yHKSV("myfav", a7)) {
        var ag = pB.getFavlist(true);
        ag.length &&
          ((a8 = uJ(ag, vE, "myfav")),
          nZ.$boxline.html(a8[0]),
          nZ.$boxinfo.empty(),
          uI(2, false, "myfav") && pB.getStatFavOnline());
      }
    }
    uw();
  }
}
function vD(a6, a7) {
  return vE(a6, a7, "top50");
}
function vE(a6, a7, a8) {
  var RI = yB,
    a9 = {
      SxcGs: function (aG, aH) {
        return aG || aH;
      },
      ELiLP: function (aG, aH) {
        return aG || aH;
      },
      wLhwy: "latest",
      kqWJS: function (aG, aH) {
        return aG(aH);
      },
      UfLaM: " isfavoris",
      bEiqg: function (aG, aH) {
        return aG + aH;
      },
      PjbXI: "</span>",
      WVXqc:
        "<div class='boxstat mymix'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-user'></use></svg></div></div>",
    },
    ab = a9.SxcGs(a6, {}),
    ag = a7 + 1 || 0,
    ah = a9.ELiLP(a8, ""),
    aj = "",
    ak = "top50" === ah,
    aq = "top50" === ah || "latest" === ah || "search" === ah,
    av = a9.wLhwy === ah || "search" === ah,
    aw = "mymix" === ah && !ab.online,
    ax = "1" == ab.private,
    ay = "mymix" === ah,
    az = "mymix" === ah,
    aA = ("mymix" === ah || "search" === ah) && vH(ab),
    aB = ("mymix" === ah || "search" === ah) && vI(ab),
    aC = "myfav" === ah || vG(ab),
    aD = vF(ab),
    aE = hz(ab.datedb) ? ab.datedb : gV(),
    aF = "line";
  return (
    (aF += aw ? " isoffline" : ""),
    (aF += ax ? " isprivate" : ""),
    (aF += aC ? a9.UfLaM : ""),
    (aF += aD ? " ismymix" : ""),
    (aF += aA ? " istop50" : ""),
    (aF += aB ? " islatest" : ""),
    (aj = a9.bEiqg("<div data-key='mix-", ab.id) + "' class='" + aF + "'>"),
    (aj += "<div class='mixbanner box-info" + (ak ? " rating" : "") + "'>"),
    (aj += ak ? "<div class='rating'>" + ag + "</div>" : ""),
    (aj += "<div class='info'>"),
    (aj += "<span class='title'>" + ab.title + a9.PjbXI),
    (aj += "<div class='dj'>"),
    (aj += aq
      ? "<div class='box-flag'><div class='fflag fflag-" +
        ab.country.toUpperCase() +
        "'></div></div>"
      : ""),
    (aj += "<span class='name'>" + ab.name + "</span>"),
    (aj += "</div>"),
    (aj += "</div>"),
    (aj += "<div class='data'>"),
    (aj += "<div class='stat'>"),
    (aj += a9.WVXqc),
    (aj +=
      "<div class='boxstat private'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-lock'></use></svg></div></div>"),
    (aj +=
      "<div class='boxstat myfav'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-rate'></use></svg></div></div>"),
    (aj +=
      "<div class='boxstat top50'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-trophy'></use></svg></div></div>"),
    (aj +=
      "<div class='boxstat latest'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-live'></use></svg></div></div>"),
    (aj +=
      "<div class='boxstat offline'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-offline'></use></svg></div></div>"),
    (aj += n5()
      ? ""
      : "<div class='boxstat liked'><div class='txt'>" +
        h9(ab.nblike) +
        "</div><div class='bck'><svg class='svg-box'><use xlink:href='#ic-like'></use></svg></div></div>"),
    (aj += n5()
      ? ""
      : "<div class='boxstat viewed'><div class='txt'>" +
        h9(ab.nbview) +
        "</div><div class='bck'><svg class='svg-box'><use xlink:href='#ic-eye'></use></svg></div></div>"),
    (aj += "</div>"),
    (aj +=
      "<span class='date' data-date='" +
      aE +
      "'>" +
      (av ? gS(aE, ab.dateQuery) : t2(aE)) +
      "</span>"),
    (aj += "</div>"),
    (aj += "</div>"),
    (aj += "<div class='box-action'>"),
    (aj +=
      "<div class='bt bt-round bt-big watch color-green'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-eye'></use></svg></div><div class='hitzone'></div></div>"),
    (aj +=
      iR || j0
        ? ""
        : "<div class='bt bt-round bt-big share color-blue'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-share'></use></svg></div><div class='hitzone'></div></div>"),
    (aj +=
      iR || j0
        ? "<div class='bt bt-round bt-big link color'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-link'></use></svg></div><div class='hitzone'></div></div>"
        : ""),
    (aj +=
      "<div class='bt bt-round bt-big fav'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-rate'></use></svg></div><div class='hitzone'></div></div>"),
    (aj += az
      ? "<div class='bt bt-round bt-big download hoverLocked'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-download'></use></svg></div><div class='ic-locked'><svg class='svg-box'><use xlink:href='#ic-lock'></use></svg></div><div class='hitzone'></div></div>"
      : ""),
    (aj += ay
      ? "<div class='bt bt-round bt-big delete'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-trash'></use></svg></div><div class='hitzone'></div></div>"
      : ""),
    (aj += "</div>"),
    (aj += "</div>")
  );
}
function vF(a6) {
  var RJ = yB;
  return vJ(a6.id, pB.getMixlist());
}
function vG(a6) {
  var RK = yB;
  return gD(a6.id, "id", pB.getFavlist(true));
}
function vH(a6) {
  var RL = yB,
    a7 = {
      JjLdS: function (a8, a9, ab) {
        return a8(a9, ab);
      },
    };
  return (
    !(a6.mymix && !a6.online) &&
    (!!vJ(a6.id, uN.top50.day) ||
      !!vJ(a6.id, uN.top50.week) ||
      !!vJ(a6.id, uN.top50.month) ||
      !!vJ(a6.id, uN.top50.year))
  );
}
function vI(a6) {
  var RM = yB;
  return !(a6.mymix && !a6.online) && vJ(a6.id, uN.latest);
}
function vJ(a6, a7, a8) {
  var a9 = {
    HeySX: function (ag, ah) {
      return ag || ah;
    },
  };
  a8 = a9.HeySX(a8, "id");
  for (var ab in a7) if (a6 == a7[ab][a8]) return true;
  return false;
}
function vK(a6, a7, a8) {
  a8 = a8 || "id";
  for (var a9 in a7) if (a6 == a7[a9][a8]) return a7[a9];
}
function vL(a6) {
  var RN = yB,
    a7 = {
      ARXsh: function (ah, aj, ak, aq) {
        return ah(aj, ak, aq);
      },
    },
    a8,
    a9 = uz(),
    ab = uA(),
    ag = a6.replace("mix-", "");
  switch (a9) {
    case "latest":
      a8 = vK(ag, uN.latest, "id");
      break;
    case "top50":
      switch (ab) {
        case "day":
          a8 = vK(ag, uN.top50.day, "id");
          break;
        case "week":
          a8 = vK(ag, uN.top50.week, "id");
          break;
        case "month":
          a8 = vK(ag, uN.top50.month, "id");
          break;
        case "year":
          a8 = vK(ag, uN.top50.year, "id");
      }
      break;
    case "mixlist":
      switch (ab) {
        case "mymix":
          a8 = vK(ag, pB.getMixlist(), "id");
          break;
        case "myfav":
          a8 = vK(ag, pB.getFavlist(true), "id");
      }
      break;
    case "search":
      a8 = vK(ag, uN.search, "id");
  }
  return a8;
}
var vM = [],
  vN = [],
  vO = [],
  vP = [],
  vQ = null;
function vR() {
  var RO = yB,
    a6 = {
      HIcKK: "spin",
      ciNhk: ".bt.playmodbox",
      RudKH: ".bt.downloadmodio",
      JVrum: ".bt.modiocreator",
      FBGkl: "blur",
      PFBCg: function (a7, a8) {
        return a7(a8);
      },
      bSlAX: function (a7, a8) {
        return a7(a8);
      },
      vzYrL: function (a7) {
        return a7();
      },
    };
  o0.$pop = o0.find(".poplist");
  o0.$bck = o0.find(".bac");
  o0.$bck.fadeIn = function () {
    var RP = RO;
    this.addClass("animateFadeIn");
  };
  o0.$bck.fadeOut = function () {
    var RQ = RO,
      a7 = {
        RMQIM: function (a8, a9) {
          return a8(a9);
        },
      };
    this.addClass("animateFadeOut").one(iF, function (a8) {
      var RR = RQ;
      $(a8.target).removeClass("animateFadeIn animateFadeOut");
    });
  };
  o0.$formSearch = o0.$pop.find("form[name=form-search-mod]").on("submit", w6);
  o0.$inputSearch = o0.$formSearch.find("input[name=input-search-mod]");
  o0.$inputSearch.on(j8.down, function (a7) {
    var RS = RO;
    o0.$inputSearch.parent().find(".input-loader").addClass(a6.HIcKK).show();
  });
  o0.$inputSearch.on("input", function (a7) {
    var RT = RO;
    $(this).parent().find(".input-loader").removeClass("spin").hide();
    w5($(this));
  });
  o0.$inputSearch.on("focus", function () {
    var RU = RO;
    $(this).parent().find(".input-loader").removeClass("spin").hide();
  });
  o0.$inputSearch.on(a6.FBGkl, function () {
    var RV = RO;
    $(this).parent().find(".input-loader").removeClass("spin").hide();
  });
  o0.$scrollbox = o0.$pop.find(".scrollbox");
  o0.$boxinfo = o0.$scrollbox.find(".boxinfo");
  o0.$boxline = o0.$scrollbox.find(".boxline");
  o0.find(".tabbox .tab").on(j8.down, uh);
  o0.find(".pagebox .tab-filter .bt").on(j8.down, uk);
  o0.find(".pagebox .tab-filter .bt.bt-back-to-list").off().on(j8.down, wP);
  o0.find(".pagebox .tab-filter .bt.bt-search-in-list").off().on(j8.down, wM);
  o0.bindLines = function () {
    var RW = RO;
    if (iD) o0.$boxline.find(".bt").on(j8.down, ky);
    else {
      o0.$boxline.find(a6.ciNhk).on(j8.down, wk);
      o0.$boxline.find(".bt.deletemodbox").on(j8.down, wq);
      o0.$boxline.find(a6.RudKH).on(j8.down, wR);
      o0.$boxline.find(".bt.updatemodio").on(j8.down, wS);
    }
    o0.$boxline.find(a6.JVrum).off().on(j8.down, wF);
    o0.$boxline.find(".bt.modioseries").off().on(j8.down, wJ);
  };
  o0.close = vY;
  o1 = $("#tab-modbox");
  o2 = $("#tab-modio");
  wh();
}
function vS() {
  var RX = yB;
  return vO.filter((a6) => {
    var RY = RX;
    {
      if (false === a6.modio) return a6;
    }
  });
}
function vT() {
  var S0 = yB;
  return vO.filter((a6) => {
    var S1 = S0;
    if (a6.modio && "object" == typeof a6.modio) return a6;
  });
}
function vU(a6) {
  var S2 = yB;
  return [...vM]
    .filter((a7) => a7.modio.submitted_by.id == a6)
    .sort((a7, a8) => a7.modio.date_live - a8.modio.date_live);
}
function vV(a6) {
  var S3 = yB;
  return [...vM]
    .filter((a7) => a7.modio.metadata_kvp.some((a8) => a8.metavalue === a6))
    .sort(
      (a7, a8) =>
        Math.min(
          ...a7.modio.metadata_kvp
            .filter((a9) => "series" === a9.metakey)
            .map((a9) => parseInt(a9.metavalue)),
        ) -
        Math.min(
          ...a8.modio.metadata_kvp
            .filter((a9) => "series" === a9.metakey)
            .map((a9) => parseInt(a9.metavalue)),
        ),
    );
}
function vW(a6, a7) {
  var S4 = yB;
  u7 = o0;
  tk();
  o0.addClass("show");
  o0.$bck.fadeIn();
  o0.$pop.addClass("open").one(iF, vX);
  (0 == vS().length && o1.hide()) || (vS().length > 0 && o1.show());
  uj(a6 || "modio", a7);
}
function vX() {
  var S5 = yB;
  tq();
  ow.removeSpinner();
  o0.$pop.addClass("opened");
  o0.$bck.on(j8.down, o0.close);
}
function vY() {
  var S6 = yB;
  u7 = null;
  tk();
  o0.$bck.off();
  o0.$bck.fadeOut();
  o0.$pop.removeClass("opened").addClass("close").one(iF, vZ);
  o0.$boxline.off();
}
function vZ() {
  var S7 = yB,
    a6 = {
      esANd: "show",
    };
  uD(u8);
  o0.$pop.removeClass("open close");
  o0.removeClass(a6.esANd);
  $(".poplist .tab", o0).removeClass("active");
  wO();
  wI();
  wL();
  u2 = null;
  u4 = null;
  u3 = null;
  mW();
  tq();
}
function w0(a6, a7) {
  var S8 = yB,
    a8 = {
      lFgYQ: ".bkg-icon",
    };
  o0.$boxline.find(".line").each(function (a9, ab) {
    var S9 = S8,
      ag = a6.find((aq) => aq.version.toString() === $(ab).attr("data-mod-v")),
      ah = ag?.["modio"]?.["logo"]?.["thumb_320x180"] || "",
      aj = $(ab).find(".rating");
    if (ag.img) {
      aj.find(".spinner-box").remove();
      aj.find(a8.lFgYQ).css({
        backgroundImage: "url(" + ag.img.src,
        opacity: 1,
      });
    } else {
      aj.append(
        "<div class='spinner-box spin'><svg class='svg-box col-version'><use xlink:href='#ic-loader'></use></svg></div>",
      );
      var ak = new Image();
      ak.onload = function () {
        var Sb = S9;
        aj.find(".spinner-box").remove();
        aj.find(a8.lFgYQ)
          .css("background-image", "url(" + ak.src + ")")
          .addClass("fadeIn");
        ag.img = ak;
      };
      ak.src = ah;
    }
  });
}
function w1(a6, a7, a8) {
  var Sg = yB,
    a9 = {
      UOJBs: "modio",
      OMOWa:
        "<div class='bul'><svg class='svg-box'><use xlink:href='#ic-check'></use></svg></div>",
    },
    ab = vO.find((aA) => aA.version == a6.version) || false,
    ag = vM.find((aA) => aA.version == a6.version) || false,
    ah = !!a6.modio,
    aj =
      (ag && ag.modio?.["date_updated"] > ab?.["modio"]?.["date_updated"]) ||
      false,
    ak = iR && gP("v") == a6.version,
    aq =
      a9.UOJBs == a8 &&
      a6.modio?.["tags"]["some"]((aA) => "Featured" === aA.name),
    av =
      "modio" == a8 &&
      a6.modio.metadata_kvp.some((aA) => "series" === aA.metakey),
    aw = "<div class='bul'></div>";
  aw = ak ? a9.OMOWa : aw;
  aw =
    ah && aj
      ? "<div class='bul color-bck-red1'><svg class='svg-box'><use xlink:href='#ic-reset'></use></svg></div>"
      : aw;
  var ax = "line";
  ax += ak && "modbox" != a8 ? " selected" : "";
  ax += "modio" == a8 ? " modio" : "";
  ax += aq ? " isfeatured" : "";
  ax += av ? " isseries" : "";
  ax += "modbox" == a8 && !ah ? " isusermod" : "";
  ax += ab && ah ? " ismodinstalled" : "";
  var ay =
      ah && !ab
        ? a6?.["modio"]?.["logo"]?.["thumb_320x180"]
        : ah && ab
          ? vO.find((aA) => aA.version == a6.version).icon
          : a6.icon,
    az = a6.size ? gY(a6.size) + "&nbsp;" : "";
  return (
    "<div data-mod-v='" +
    a6.version +
    "' data-zip-url='" +
    (a6.modio?.["modfile"]?.["download"]?.["binary_url"] || "") +
    "' class='" +
    ax +
    "'>\n\t\t\t\t\t\t<div class='mixbanner box-info'>\n\t\t\t\t\t\t\t<div class='rating'>\n\t\t\t\t\t\t\t\t<div class='bkg-icon' style='background-image:url(" +
    ay +
    ")'></div>\n\t\t\t\t\t\t\t\t" +
    aw +
    "\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t<div class='info'>\n\t\t\t\t\t\t\t\t<span class='title'>" +
    a6.name +
    "</span>\n\t\t\t\t\t\t\t\t<div class='dj'><span class='name'>" +
    a6.crew +
    "</span></div>\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t<div class='data'>\n\t\t\t\t\t\t\t\t<div class='stat'>\n\t\t\t\t\t\t\t\t\t<div class='boxstat modinstalled'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-mod-ok'></use></svg></div></div>\n\t\t\t\t\t\t\t\t\t<div class='boxstat featured'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-trophy'></use></svg></div></div>\n\t\t\t\t\t\t\t\t\t<div class='boxstat series'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-mod-serie'></use></svg></div></div>\n\t\t\t\t\t\t\t\t\t<div class='boxstat usermod'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-user'></use></svg></div></div>\n\t\t\t\t\t\t\t\t\t" +
    (ag
      ? "<div class='boxstat download'><div class='txt'>" +
        ag.modio?.["stats"]?.["downloads_total"] +
        "</div><div class='bck'><svg class='svg-box'><use xlink:href='#ic-download'></use></svg></div></div>"
      : "") +
    "\n\t\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t\t<span class='date'>" +
    az +
    "</span>\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t</div>\n\t\t\t\t\t\t<div class='box-action'>\n\t\t\t\t\t\t\t" +
    (ah && !ab
      ? "<div class='bt bt-round bt-big downloadmodio hoverLocked'><div class='bck color-bck-blue1'><svg class='svg-box'><use xlink:href='#ic-mod-down'></use></svg></div><div class='ic-locked  mini'><svg class='svg-box'><use xlink:href='#ic-lock'></use></svg></div><div class='hitzone'></div></div>"
      : "") +
    "\n\t\t\t\t\t\t\t" +
    (!ab || aj || ak
      ? ""
      : "<div class='bt bt-round bt-big playmodbox'><div class='bck color-bck-green1'><svg class='svg-box'><use xlink:href='#ic-play'></use></svg></div><div class='hitzone'></div></div>") +
    "\n\t\t\t\t\t\t\t" +
    (ah && aj
      ? "<div class='bt bt-round bt-big updatemodio'><div class='bck color-bck-blue1'><svg class='svg-box'><use xlink:href='#ic-reset'></use></svg></div><div class='hitzone'></div></div>"
      : "") +
    "\n\t\t\t\t\t\t\t" +
    (ah && !wx
      ? "<div class='bt bt-round bt-big modiocreator'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-modder'></use></svg></div><div class='hitzone'></div></div>"
      : "") +
    "\n\t\t\t\t\t\t\t" +
    (ah && av && !wy
      ? "<div class='bt bt-round bt-big modioseries'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-mod-serie'></use></svg></div><div class='hitzone'></div></div>"
      : "") +
    "\n\t\t\t\t\t\t\t" +
    (ah && ab
      ? "<div class='bt bt-round bt-big deletemodbox'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-mod-delete'></use></svg></div><div class='hitzone'></div></div>"
      : "") +
    "\n\t\t\t\t\t\t\t" +
    ("modbox" == a8 && ab
      ? "<div class='bt bt-round bt-big deletemodbox'><div class='bck color-bck-red1'><svg class='svg-box'><use xlink:href='#ic-trash'></use></svg></div><div class='hitzone'></div></div>"
      : "") +
    "\n\t\t\t\t\t\t</div>\n\t\t\t\t\t</div>"
  );
}
function w2(a6, a7) {
  var Sh = yB,
    a8 = a6.find(".rating .bul");
  a8.length
    ? a8.find(".svg-box use").attr("xlink:href", "#ic-" + a7)
    : a6
        .find(".rating")
        .append(
          "<div class='bul'><svg class='svg-box'><use xlink:href='#ic-" +
            a7 +
            "'></use></svg></div>",
        );
}
function w3(a6) {
  var Sj = yB,
    a7 = a6.find(".rating .bul");
  a7.length && a7.empty();
}
function w4() {
  var Sk = yB;
  vQ = {
    name: px.name,
    crew: px.credit.crewname,
  };
  tk();
  mE.add(oy);
  lC("mod", "clipboard");
}
function w5(a6) {
  var Sq = yB,
    a7 = {
      TXFpS: "modio",
      ZtUAO: function (a9) {
        return a9();
      },
    },
    a8 = hh(a6.val().substr(0, 50)).toLowerCase();
  (a7.TXFpS == uz() ? vM : vS()).forEach(function (a9) {
    var Sv = Sq;
    [a9.name, a9?.["crew"], ...a9?.["modders"]].filter((ab) =>
      ab.toLowerCase().startsWith(a8),
    ).length
      ? o0.$boxline.find(".line[data-mod-v=" + a9.version + "]").show()
      : o0.$boxline.find(".line[data-mod-v=" + a9.version + "]").hide();
  });
}
function w6() {
  var Sw = yB;
  o0.$inputSearch.trigger("blur");
}
var w7 = false;
async function w8(a6) {
  var Sx = yB,
    a7 = {
      teDAh: function (a8, a9) {
        return a8 < a9;
      },
      KOKld: function (a8, a9) {
        return a8 === a9;
      },
      BqCsw: "#ic-network-off",
      aQOXT: function (a8, a9) {
        return a8(a9);
      },
      CRprY: "visit_modlist",
    };
  if (w7) return false;
  if (!iU) {
    if (a7.KOKld("spzZE", "spzZE"))
      return (
        o2.find("svg use").attr("xlink:href", a7.BqCsw),
        uq("filter-installed"),
        false
      );
    else (a9 || ab) && ag.mode("unhide");
  }
  if (!vM.length) {
    const a9 = await tv({
      path: "incredimods",
      file: "modio.json",
    });
    if (a9.data) {
      const ag = (gR() - a9.data.ts) / 1000;
      vM = a7.teDAh(ag, 600) ? a9.data.list : [];
    }
  }
  if (vM.length) return (uq("filter-best"), a6 && a6(), false);
  w7 = true;
  uE(o2);
  await new Promise((ah) => setTimeout(ah, 250));
  try {
    const ah = new URLSearchParams(k7()).toString(),
      aj = iM + "ph4/api.php?q=modio&" + ah,
      ak = await fetch(aj);
    if (!ak.ok) throw new Error("HTTP error " + ak.status);
    const aq = await ak.json();
    aq.modio_json = aq?.["modslist"]?.["data"] || aq?.["data"];
    w9();
    const av = aq.modio_json.map((aw) => ({
      modders: "",
      version: aw.id,
      name: aw.name,
      date: gW(aw.modfile.date_added),
      crew: aw.submitted_by.username,
      modio: aw,
    }));
    if (av)
      return (
        kg(av),
        (w7 = false),
        ((vM = av).timestamp = gR()),
        uq("filter-best"),
        await tw({
          path: "incredimods",
          file: "modio.json",
          data: {
            ts: gR(),
            list: vM,
          },
        }),
        null == localStorage.getItem("visit_modlist") &&
          ("venat" === "venat"
            ? (localStorage.setItem(a7.CRprY, true), kQ())
            : ((aq = "Opera"),
              (av = aw.substring(ax + 6)),
              -1 != (ay = az.indexOf("Version")) &&
                (aA = aB.substring(aC + 8)))),
        a6 && a6(),
        true
      );
    w7 = false;
  } catch (ax) {
    if (false) {
      if (a8) {
        var az = ab.toString(),
          aA = az.indexOf(".");
        return az.replace(/\d(?=(?:\d{3})+(?:\.|$))/g, function (aB, aC) {
          var Sy = Sx;
          return a7.teDAh(aA, 0) || aC < aA ? aB + " " : aB;
        });
      }
      return 0;
    } else {
      w7 = false;
      o0.isOpen() &&
        kB({
          error: "load modio " + ax,
        });
    }
  }
}
function w9() {
  var Sz = yB;
  w7 = false;
  uF(o2, "#ic-mod-down");
}
function wb() {
  var SA = yB,
    a6 = {
      VEDJB: "active",
      sbMES: "pop.noCoServerText",
      anXoS: "bt.ok",
    };
  w9();
  o0.isOpen() &&
    o2.hasClass(a6.VEDJB) &&
    oW.open(lN(a6.sbMES), lN("pop.noCoServerTitle"), [lN(a6.anXoS)]);
}
function wg(a6) {
  var SB = yB,
    a7 = {
      UXwXq: "<br>",
      bIfaM: "#ic-network-off",
    };
  if (o0.isOpen() && o2.hasClass("active")) {
    if (iU || "filter-installed" == uA()) {
      var ab = uJ(a6 || vN, w1, "modio");
      o0.$boxline.html(ab[0]);
      o0.$scrollbox
        .find(".spinner-box")
        .removeClass("spin")
        .hide()
        .find("svg use")
        .attr("xlink:href", "#ic-loading");
      o0.$boxinfo.html(
        lN("txt.modlistInfo1") + a7.UXwXq + lN("txt.modlistInfo2"),
      );
      uw();
    } else {
      o0.$scrollbox
        .find(".spinner-box")
        .removeClass("spin")
        .show()
        .find("svg use")
        .attr("xlink:href", a7.bIfaM);
      o0.$boxinfo.html(lN("pop.noNetworkText"));
    }
  }
}
async function wh() {
  var SC = yB;
  await tv({
    path: "incredimods",
    file: "localmods.json",
  })
    .then((a6) => {
      var SD = SC;
      if (!a6.hasOwnProperty("data") && !a6.hasOwnProperty("notfound"))
        throw new Error();
      vO = a6.data || [];
    })
    .catch((a6) => {
      var SE = SC;
      o0 &&
        o0.isOpen() &&
        kB({
          error: "load local mods",
        });
    });
}
function wj() {
  var SF = yB;
  const a6 = vS();
  if (o0.isOpen() && $("#tab-modbox").hasClass("active")) {
    {
      var a7 = uJ(a6, w1, "modbox");
      o0.$boxline.html(a7[0]);
      o0.$boxinfo.html("");
      uw();
    }
  }
}
function wk() {
  var SG = yB,
    a6 = {
      TIhjr: function (a8, a9) {
        return a8(a9);
      },
    },
    a7 = $(this).closest(".line");
  vO.find((a8) => a8.version == a7.attr("data-mod-v"));
  tk();
  nX.removeClass("white");
  hE(nX, "fadeIn", "opacity", function () {
    var SH = SG;
    gH("app." + iC + "?v=" + a7.attr("data-mod-v"));
  });
}
function wq() {
  var SI = yB,
    a6 = $(this),
    a7 = a6.closest(".line"),
    a8 = a7.attr("data-mod-v"),
    a9 = /^[0-9]+$/.test(a8);
  mE.add(a6);
  a9
    ? oW.open(
        "Do you want to uninstall this Mod?",
        "Uninstall",
        [lN("bt.yes"), lN("bt.no")],
        [
          function () {
            var SJ = SI;
            wv(a7);
            mE.reset();
            oW.close();
          },
          function () {
            var SK = SI;
            mE.reset();
            oW.close();
          },
        ],
      )
    : oW.open(
        lN("pop.deleteText"),
        lN("pop.deleteTitle"),
        [lN("bt.yes"), lN("bt.no")],
        [
          function () {
            wv(a7);
            mE.reset();
            oW.close();
          },
          function () {
            var SL = SI;
            mE.reset();
            oW.close();
          },
        ],
      );
}
async function wv(a6) {
  var SM = yB,
    a7 = {
      PyXCK: function (ag, ah) {
        return ag(ah);
      },
      btEUb: function (ag) {
        return ag();
      },
    },
    a8 = a6.attr("data-mod-v"),
    a9 = a8 == gP("v"),
    ab = /^[0-9]+$/.test(a8);
  try {
    await ww(a8);
    uy(a6);
    uD(a6);
    nk(a8);
    if (a9) hE($("#fade-all"), "fadeIn", "opacity", gI);
    else {
      if (ab) {
        "filter-installed" == uA() && (vN = vT());
        wg();
      } else
        a6.addClass("bckFlash2").one(iF, (ag) => {
          var SN = SM;
          $(ag.target).remove();
        });
    }
  } catch (ag) {
    kB({
      error: ag.explainError || ag.message || ag,
    });
  }
}
async function ww(a6) {
  var SO = yB;
  try {
    if (!vO.find((a8) => a8.version == a6)) throw new Error("Mod ID not found");
    var a7 = vO
      .map((a8) => {
        const { img: a9, ...ab } = a8;
        return ab;
      })
      .filter((a8) => a8.version != a6);
    if (
      (
        await tw({
          path: "incredimods",
          file: "localmods.json",
          data: a7,
        })
      ).ok
    )
      return (
        await tx({
          path: "incredimods",
          file: a6 + ".json",
        }),
        (vO = a7),
        true
      );
  } catch (a8) {
    throw new Error("Delete Mod " + a8);
  }
}
var wx = false,
  wy = false,
  wz = "";
function wA() {
  wO();
  vN = vM;
  wg();
}
function wB() {
  var SP = yB;
  wO();
  let a6 = [...vM].filter((ag) =>
    ag.modio.tags?.["some"]((ah) => "Featured" === ah.name),
  );
  const a7 = (ag) => {
      var SQ = SP;
      const ah = ag.modio.metadata_kvp?.["find"]((aj) => "rate" === aj.metakey);
      return ah ? parseFloat(ah.metavalue) : null;
    },
    a8 = a6.filter((ag) => null !== a7(ag)).sort((ag, ah) => a7(ah) - a7(ag)),
    a9 = a6.filter((ag) => null === a7(ag));
  for (let ag = a9.length - 1; ag > 0; ag--) {
    const ah = Math.floor(Math.random() * (ag + 1));
    [a9[ag], a9[ah]] = [a9[ah], a9[ag]];
  }
  const ab = [...a8, ...a9];
  vN = ab;
  wg();
}
function wC() {
  var SR = yB;
  wO();
  const a6 = [...vM]
    .sort((a7, a8) => a7.modio.date_live - a8.modio.date_live)
    .sort(
      (a7, a8) =>
        a8.modio.stats.downloads_total - a7.modio.stats.downloads_total,
    );
  vN = a6;
  wg();
}
function wD() {
  wO();
  vN = vT();
  wg();
}
function wE() {
  wI();
  wL();
  wO();
  wj();
}
function wF(a6) {
  var SS = yB;
  a6 && a6.stopPropagation();
  var a7 = $(this).closest(".line").attr("data-mod-v");
  wG(vM.find((a8) => a8.version == a7).modio);
}
function wG(a6) {
  var ST = yB,
    a7 = {
      zzctb: ".pagebox#box-modio .tab-filter #bt-filter-best",
    };
  wx = true;
  wz = uA() || "filter-best";
  wL();
  wO();
  o0.find(a7.zzctb).hide();
  o0.find(".pagebox#box-modio .tab-filter #bt-filter-all").hide();
  o0.find(".pagebox#box-modio .tab-filter #bt-filter-count").hide();
  o0.find(".pagebox#box-modio .tab-filter #bt-filter-installed").hide();
  o0.find(".pagebox#box-modio .tab-filter .bt-back-to-list .txt").text(
    a6.submitted_by.username,
  );
  o0.find(".pagebox#box-modio .tab-filter .bt-back-to-list").show();
  uv();
  vN = vU(a6.submitted_by.id);
  wg();
}
function wH() {
  var SU = yB,
    a6 = {
      vEeOG: function (a9, ab) {
        return a9(ab);
      },
    };
  if (!iQ) {
    var a7 = pF || gP("v"),
      a8 = vO.find((a9) => a9.version == a7);
    vW("modio", () => {
      var SV = SU;
      wG(a8.modio);
    });
  }
}
function wI() {
  var SW = yB;
  wx &&
    (o0.find(".pagebox#box-modio .tab-filter #bt-filter-best").show(),
    o0.find(".pagebox#box-modio .tab-filter #bt-filter-all").show(),
    o0.find(".pagebox#box-modio .tab-filter #bt-filter-count").show(),
    o0.find(".pagebox#box-modio .tab-filter #bt-filter-installed").show(),
    o0.find(".pagebox#box-modio .tab-filter .bt-back-to-list").hide());
  wx = false;
}
function wJ(a6) {
  var SX = yB,
    a7 = {
      Lgpgs: "data-mod-v",
    };
  a6 && a6.stopPropagation();
  var a8 = $(this).closest(".line").attr(a7.Lgpgs);
  wK(vM.find((a9) => a9.version == a8).modio);
}
function wK(a6) {
  var SY = yB,
    a7 = {
      irvpu: "filter-best",
    };
  wy = true;
  wz = uA() || a7.irvpu;
  wI();
  wO();
  o0.find(".pagebox#box-modio .tab-filter #bt-filter-best").hide();
  o0.find(".pagebox#box-modio .tab-filter #bt-filter-all").hide();
  o0.find(".pagebox#box-modio .tab-filter #bt-filter-count").hide();
  o0.find(".pagebox#box-modio .tab-filter #bt-filter-installed").hide();
  o0.find(".pagebox#box-modio .tab-filter .bt-back-to-list").show();
  uv();
  const a8 = a6.metadata_kvp.find(
    (ab) => "seriesname" === ab.metakey,
  ).metavalue;
  vN = vV(a8);
  const a9 = vN[0]?.["modio"]?.["logo"]?.["thumb_1280x720"] || "";
  o0.find(".pagebox#box-modio .tab-filter .bt-back-to-list .txt").text(
    a8 + " Series",
  );
  a9 &&
    o0
      .find(".scrollbox")
      .prepend(
        "<div class='boxtop' style='background-image:url(" + a9 + ")'></div>",
      );
  wg();
}
function wL() {
  var SZ = yB,
    a6 = {
      cvObu: ".pagebox#box-modio .tab-filter #bt-filter-count",
    };
  wy &&
    (o0.find(".scrollbox .boxtop").remove(),
    o0.find(".pagebox#box-modio .tab-filter #bt-filter-best").show(),
    o0.find(".pagebox#box-modio .tab-filter #bt-filter-all").show(),
    o0.find(a6.cvObu).show(),
    o0.find(".pagebox#box-modio .tab-filter #bt-filter-installed").show(),
    o0.find(".pagebox#box-modio .tab-filter .bt-back-to-list").hide());
  wy = false;
}
function wM() {
  var T0 = yB,
    a6 = {
      Fshmn: "modio",
      VMQBB: function (a7) {
        return a7();
      },
    };
  o0.$formSearch.hasClass("show")
    ? (a6.Fshmn == uz() && uq(uA()), wO())
    : (wL(), wI(), wg("modio" == uz() ? vM : vS()), wN());
}
function wN() {
  var T1 = yB;
  o0.$formSearch.addClass("show");
  o0.find(".pagebox .tab-filter .bt.bt-search-in-list .svg-box use").attr(
    "xlink:href",
    "#ic-close",
  );
  !wx &&
    !wy &&
    (o0.find(".pagebox#box-modio .tab-filter #bt-filter-best").hide(),
    o0.find(".pagebox#box-modio .tab-filter #bt-filter-all").hide(),
    o0.find(".pagebox#box-modio .tab-filter #bt-filter-count").hide(),
    o0.find(".pagebox#box-modio .tab-filter #bt-filter-installed").hide());
}
function wO() {
  var T2 = yB,
    a6 = {
      ghopu: "xlink:href",
      bZPnd: ".line",
    };
  o0.$inputSearch.val("");
  o0.$inputSearch.trigger("blur");
  o0.$formSearch.removeClass("show");
  o0.find(".pagebox .tab-filter .bt.bt-search-in-list .svg-box use").attr(
    a6.ghopu,
    "#ic-search",
  );
  o0.$boxline.find(a6.bZPnd).show();
  !wx &&
    !wy &&
    (o0.find(".pagebox#box-modio .tab-filter #bt-filter-best").show(),
    o0.find(".pagebox#box-modio .tab-filter #bt-filter-all").show(),
    o0.find(".pagebox#box-modio .tab-filter #bt-filter-count").show(),
    o0.find(".pagebox#box-modio .tab-filter #bt-filter-installed").show());
}
function wP() {
  uv();
  wI();
  wL();
  uq(wz);
  wz = "";
}
function wQ() {
  gL("mod");
}
function wR() {
  wW(this, false);
}
function wS() {
  wW(this, true);
}
function wT() {
  wV = false;
  k2();
  mE.reset();
}
function wU(a6, a7) {
  var T3 = yB;
  mE.reset();
  o0.isOpen() && "modio" == uz() && (wO(), wg());
  wT();
  lj(a6, a7);
}
var wV = false;
async function wW(a6, a7) {
  var T4 = yB,
    a8 = {
      BRsAa: "Report bug",
    };
  const a9 = $(a6),
    ab = a9.closest(".line").attr("data-mod-v"),
    ag = vM.find((aj) => aj.version == ab).modio;
  k1();
  try {
    mE.add(a9);
    lg(a7);
    wV = true;
    const aj = await x2(ag.modfile.download.binary_url, (aq) => {
      var T5 = T4;
      lh("Downloading ZIP", aq / 2);
    });
    if (!wV) return false;
    const ak = await x9(aj, (aq) => {
      lh("Unzipping", 50 + aq / 5);
    });
    if (!wV) return false;
    await x0(ak, a7, ag);
    mE.reset();
  } catch (aq) {
    var ah = aq.explainError || aq.message || aq;
    kB({
      error: ah,
      buttons: [
        {
          txt: a8.BRsAa,
          func: () => {
            lE(ag, ah);
          },
        },
        {
          txt: lN("bt.close"),
          func: oW.close,
        },
      ],
      showError: true,
    });
    oY.isOpen() && "download-mod" == oY.getName() && oY.close();
    wT();
  }
}
async function wX(a6) {
  var T6 = yB,
    a7 = {
      upRON: function (a9, ab, ag) {
        return a9(ab, ag);
      },
      uKgNf: function (a9, ab) {
        return a9(ab);
      },
      WqqfN: function (a9, ab) {
        return a9(ab);
      },
    };
  try {
    var a8 = ".apk" === a6.name.toLowerCase().slice(a6.name.lastIndexOf("."));
    if (a8) return false;
    lg();
    const a9 = await a6.arrayBuffer();
    lh("ZIP convert", 50);
    const ab = await x9(
      a9,
      (ag) => {
        var T7 = T6;
        lh("Unzipping", 50 + ag / 5);
      },
      a8,
    );
    await x0(ab);
  } catch (ag) {
    wZ(ag);
  }
}
async function wY() {
  var T8 = yB,
    a6 = {
      yjIdb: "user aborted",
    };
  try {
    const a7 = await x1();
    lg();
    await x0(a7);
  } catch (a8) {
    (a8 instanceof DOMException && a8.message.includes(a6.yjIdb)) || wZ(a8);
  }
}
function wZ(a6) {
  var T9 = yB,
    a7 = {
      sfZDR: function (a8, a9) {
        return a8(a9);
      },
      CJAoD: "download-mod",
    };
  kB({
    error: a6.explainError || a6.message || a6,
    buttons: [
      {
        txt: "Read the doc",
        func: wQ,
      },
      {
        txt: lN("bt.close"),
        func: oW.close,
      },
    ],
    showError: true,
  });
  oY.isOpen() && a7.CJAoD == oY.getName() && oY.close();
}
async function x0(a6, a7, a8) {
  var Tb = yB;
  const a9 = await x4(a6);
  lh("Verification", 85);
  const ab = await x5(a9);
  lh("Reading files", 90);
  a7 && a8 && (await ww(a8?.["id"]));
  const ag = await x6(ab, a9["app.json"].file, a8);
  lh("Writing files", 100);
  vO = ag.modslist;
  await new Promise((ah) => setTimeout(ah, 500));
  wU(ag.modfile, a7);
}
function x1() {
  return false;
}
async function x2() {
  return false;
}
async function x3() {
  return false;
}
async function x4() {
  return false;
}
async function x5() {
  return false;
}
async function x6() {
  return false;
}
const x8 = [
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
async function x2(a6, a7) {
  return await x3(a6, a7);
}
async function x3(a6, a7) {
  var Tg = yB,
    a8 = {
      AXeuS: "ZIP fetch",
      nioSO: "Content-Length",
    };
  const a9 = await fetch(a6);
  if (!a9.ok) throw new Error(a9?.["status"] || a8.AXeuS);
  const ab = a9.headers.get(a8.nioSO),
    ag = ab ? parseInt(ab, 10) : null,
    ah = a9.body.getReader(),
    aj = [];
  let ak = 0;
  for (;;) {
    const { done: aw, value: ax } = await ah.read();
    if (aw) break;
    aj.push(ax);
    ak += ax.length;
    ag && "function" == typeof a7 && a7(((ak / ag) * 100).toFixed(2));
  }
  const aq = new Uint8Array(ak);
  let av = 0;
  for (const ay of aj) {
    aq.set(ay, av);
    av += ay.length;
  }
  return aq.buffer;
}
async function x9(a6, a7, a8) {
  var Th = yB,
    a9 = {};
  let ab = 0;
  const ag = await JSZip.loadAsync(a6, {
      onProgress: (ak) => {
        var Tj = Th,
          aq = ak.percent.toFixed(2);
        a7(aq);
      },
    }),
    ah = Object.values(ag.files);
  let aj = "";
  if (!(j9 && iH < 174) && !a8) {
    for (const ak of ah)
      if (!ak.dir && ak.name.endsWith(".apk")) {
        lh("Extracting APK", 70);
        const aq = await ak.async("blob"),
          av = await aq.arrayBuffer();
        return await x9(av, a7, true);
      }
  }
  for (const aw of ah)
    if (aw.name.endsWith("app.json")) {
      aj = aw.name.slice(0, -8);
      break;
    }
  for (const ax of ah) {
    if (ax.dir) continue;
    if (ax.name.startsWith("._") || ax.name.startsWith("__MACOSX")) continue;
    if (!x8.includes(ax.name.toLowerCase().slice(ax.name.lastIndexOf("."))))
      continue;
    const ay = await ax.async("blob"),
      az = ax.name.replace(aj, ""),
      aA = az.split("/").pop(),
      aB = h3(aA);
    ay.size;
    ab += new File([ay], aA, {
      type: aB,
    }).size;
    if (ab > 262144000) throw new Error("files exceed " + 250 + "MB");
    a9[az] = {
      name: aA,
      kind: "file",
      type: aB,
      path: az,
      data: ay,
    };
  }
  return (a8 && (a9 = await xb(a9)), a9);
}
async function xb(a6) {
  var Tk = yB,
    a7 = {
      zeSDr: "sound/",
      zjvmR: "/mipmap",
      dTnva: "popup-album",
      eRFIw: function (aA, aB, aC) {
        return aA(aB, aC);
      },
      hxwKf: "mod-asset/app.js",
      WfOlf: function (aA, aB, aC) {
        return aA(aB, aC);
      },
      rLkmY: "home-screen",
      hflJm: "image/",
      zYzjq: function (aA, aB) {
        return aA != aB;
      },
    },
    a8,
    a9,
    ab,
    ag,
    ah,
    aj = "",
    ak = false;
  function aq(aA, aB, aC) {
    var Tq = Tk,
      aD = {
        DqHYm: function (aE, aF) {
          return aE(aF);
        },
      };
    {
      for ([a8, a9] of Object.entries(a6))
        a8.includes(aA) &&
          (!aC || a8.includes(aC)) &&
          ((ab = a8.replaceAll(aA, aB)),
          (a6[ab] = a9),
          (a6[ab].path = ab),
          (a6[ab].name = a9.name.replaceAll(aA, aB)),
          delete a6[a8]);
    }
  }
  for ([a8, a9] of Object.entries(a6))
    [
      "app.js",
      "apps.js",
      "app.json",
      "anime/",
      a7.zeSDr,
      "video/",
      a7.zjvmR,
      "game-bck",
      "game-picto",
      "home-screen",
      "homescreen",
      "polo-sprite",
      "icon.",
      a7.dTnva,
    ].some((aA) => a8.includes(aA)) || delete a6[a8];
  aq("/asset-v1/", "/mod-asset/");
  for ([a8, a9] of Object.entries(a6)) a8.includes("/asset-v") && delete a6[a8];
  for ([a8, a9] of Object.entries(a6))
    if (a8.endsWith("js/apps.js")) {
      var av = a8.replace("js/apps.js", a7.hxwKf);
      a6[av] = a9;
      a6[av].path = av;
      a6[av].name = "app.js";
      delete a6[a8];
      break;
    }
  for ([a8, a9] of Object.entries(a6))
    if (a8.endsWith("/app.js")) {
      var aw = await xg(a9),
        ax = a8.replace("app.js", "app.json"),
        ay = a9.name.replace("app.js", "app.json");
      a6[ax] = a9;
      a6[ax].name = ay;
      a6[ax].path = ax;
      a6[ax].type = h3("json");
      a6[ax].data = new Blob([JSON.stringify(aw)], {
        type: "application/json",
      });
      delete a6[a8];
      ak = true;
      break;
    }
  if (!ak) return [];
  for ([a8, a9] of Object.entries(a6))
    [".png", ".jpg", ".gif", ".mp4", ".webm"].some((aA) => a8.includes(aA)) &&
      ((ah = a8.toLowerCase().slice(a8.lastIndexOf("."))),
      !a8.includes("@2x.") &&
        !a8.includes("-hd.") &&
        !a8.includes("-ld.") &&
        ((ab = a8.replace("" + ah, "-ld" + ah)),
        (a6[ab] = a9),
        (a6[ab].path = ab),
        (a6[ab].name = a9.name.replace("" + ah, "-ld" + ah)),
        delete a6[a8]));
  aq(" ", "_");
  aq("@2x.", "-hd.");
  aq("-hd.", ".");
  aq("homescreen", a7.rLkmY);
  aq("-sprite", "", "anime/");
  aq("img/", a7.hflJm);
  aq("splash/", a7.hflJm);
  aq("video/", "bonus/");
  for ([a8, a9] of Object.entries(a6)) {
    ah = a8.toLowerCase().slice(a8.lastIndexOf("."));
    var az = false;
    if (a8.includes("/icon-ld") || a8.includes("/ic_launcher-ld")) {
      az = true;
      ab = "image/icon" + ah;
      ag = "icon" + ah;
    } else {
      if (a8.includes("image/polo-sprite")) {
        az = true;
        ab = a8.includes("-ld.") ? "anime/0_polo-ld.png" : "anime/0_polo.png";
        ag = a8.includes("-ld.") ? "0_polo-ld.png" : "0_polo.png";
      } else
        a8.includes("popup-album") &&
          ((az = true), (ab = "image/crew" + ah), (ag = "crew" + ah));
    }
    az &&
      ((a6[ab] = a9), (a6[ab].path = ab), (a6[ab].name = ag), delete a6[a8]);
  }
  for ([a8, a9] of Object.entries(a6))
    if (!a8.startsWith("anime/") && a8.includes("anime/")) {
      aj = a8.split("anime/")[0];
      break;
    }
  if (a7.zYzjq("", aj)) {
    for ([a8, a9] of Object.entries(a6))
      if (!a8.startsWith("sound/") && a8.includes("sound/")) {
        aj = a8.split("sound/")[0];
        break;
      }
  }
  return (aq(aj, ""), (a6.fromapk = true), a6);
}
async function x4(a6) {
  var Tv = yB,
    a7 = {
      HQbfC: "object",
      BHyUv: function (ak, aq) {
        return ak(aq);
      },
      ecrLD: "app.json",
      fjdlu: function (ak, aq, av) {
        return ak(aq, av);
      },
      tlaET: function (ak, aq) {
        return ak(aq);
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
    a8 = a6,
    a9 = [];
  function ab(ak) {
    var Tw = Tv;
    if (!a8[ak]) return (a9.push("file <b>" + ak + "</b> is missing"), false);
    if (!a8[ak].type)
      return (a9.push("file <b>" + ak + "</b> type missing"), false);
    if (
      !(function (aq) {
        var Tx = Tw,
          av = aq.toLowerCase().slice(aq.lastIndexOf(".")),
          aw = h3(av);
        if (a7.HQbfC == typeof a8[aq].type) {
          if (a8[aq].type.type !== aw) return false;
        } else {
          if ("string" != typeof a8[aq].type)
            return (a9.push("file type <b>" + aq + "</b> bug"), false);
          if (a8[aq].type !== aw) return false;
        }
        return true;
      })(ak)
    )
      return (a9.push("file <b>" + ak + "</b> must be " + _type), false);
    a8[ak].keep = true;
  }
  try {
    if (a7.obhRK === "OTkIc") {
      var aq = ak.ipc.readUserFile({
        path: aq.path,
        file: av.file,
      });
      aq.data
        ? aw({
            data: ax.parse(aq.data),
          })
        : aq.notfound
          ? ay({
              notfound: 1,
            })
          : az(new aA("IPC read"));
    } else {
      if (!a8["app.json"]) throw new Error("app.json file is missing");
      var ag = await new Promise((aq, av) => {
        var Ty = Tv;
        const aw = new FileReader();
        aw.onload = () => aq(aw.result);
        aw.onerror = () => av(new Error("reading app.json bug"));
        aw.readAsText(a8[a7.ecrLD].data);
      });
      ("string" == typeof ag || ag instanceof String) &&
        (ag = DOMPurify.sanitize(ag, {
          ALLOWED_TAGS: [],
          ALLOWED_ATTR: [],
        }));
      try {
        appJson = JSON.parse(ag);
        appJson.format = [];
        const aq = [
          "name",
          a7.VcGTK,
          "looptime",
          "totalframe",
          "bonusloopA",
          "bonusendloopA",
          "animearray",
          "credit",
        ].filter((av) => !(av in appJson));
        aq.length > 0 &&
          aq.forEach((av) => {
            var Tz = Tv;
            a9.push("missing key <b>" + av + "</b> in app.json");
          });
      } catch (av) {
        throw new Error("invalid app.json");
      }
      if (a9.length)
        throw (() => {
          var TA = Tv;
          const aw = new Error("custom error");
          return (
            (aw.modFilesError = true),
            (aw.explainError = a9.map((ax) => ax + "[%]").join("")),
            aw
          );
        })();
      for (let [aw, ax] of Object.entries(a6)) {
        aw.includes("sound/") &&
          aw.includes(".mp3") &&
          appJson.format.push("mp3");
        aw.includes("sound/") &&
          aw.includes(".ogg") &&
          appJson.format.push(a7.imUfZ);
        aw.includes("bonus/") &&
          aw.includes(a7.qCJBS) &&
          appJson.format.push("mp4");
        aw.includes("bonus/") &&
          aw.includes(".webm") &&
          appJson.format.push(a7.bqIuu);
        aw.includes("bonus/") &&
          aw.includes("-ld.") &&
          appJson.format.push("ld");
        aw.includes("bonus/") &&
          (aw.includes(".mp4") || aw.includes(".webm")) &&
          !aw.includes("-ld.") &&
          appJson.format.push("hd");
        aw.includes("anime/") &&
          aw.includes("-ld.png") &&
          appJson.format.push("ld");
        aw.includes(a7.LkMTS) &&
          aw.includes(".png") &&
          !aw.includes("-ld.png") &&
          appJson.format.push("hd");
      }
      appJson.format = [...new Set(appJson.format)];
      if (!appJson.format.includes("mp3") && !appJson.format.includes(a7.imUfZ))
        throw new Error(a7.hBWZT);
      if (
        !appJson.format.includes("mp3") &&
        appJson.format.includes("ogg") &&
        !iY
      )
        throw new Error("OGG not supported");
      if (
        !appJson.format.includes("ogg") &&
        appJson.format.includes("mp3") &&
        !iX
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
      ab("app.json");
      appJson.animearray &&
        appJson.animearray.forEach((az) => {
          var TB = Tv;
          if (az.name) {
            {
              const aA = "anime/" + az.name + ".json",
                aB = "anime/" + az.name + ".png",
                aC = "anime/" + az.name + "-ld.png",
                aD = "sound/mp3/" + az.name + "_a.mp3",
                aE = "sound/mp3/" + az.name + "_b.mp3",
                aF = "sound/ogg/" + az.name + "_a.ogg",
                aG = "sound/ogg/" + az.name + "_b.ogg";
              ab(aA);
              appJson.format.includes("hd") && ab(aB);
              appJson.format.includes("ld") && ab(aC);
              appJson.format.includes("mp3") && ab(aD);
              appJson.format.includes("ogg") && ab(aF);
              !az.uniqsnd && appJson.format.includes("mp3") && ab(aE);
              !az.uniqsnd && appJson.format.includes("ogg") && ab(aG);
            }
          }
        });
      appJson.bonusarray &&
        appJson.bonusarray.forEach((az) => {
          var TC = Tv;
          if (az.name) {
            const aA = "bonus/" + az.name + ".mp4",
              aB = "bonus/" + az.name + "-ld.mp4",
              aC = "bonus/" + az.name + ".webm",
              aD = "bonus/" + az.name + "-ld.webm",
              aE = "bonus/" + az.name + ".svg",
              aF = "sound/mp3/" + az.sound + ".mp3",
              aG = "sound/mp3/" + az.predrop + ".mp3",
              aH = "sound/ogg/" + az.sound + ".ogg",
              aI = "sound/ogg/" + az.predrop + ".ogg";
            az.svg || ab(aE);
            appJson.format.includes("mp4") &&
              appJson.format.includes("hd") &&
              ab(aA);
            appJson.format.includes("mp4") &&
              appJson.format.includes("ld") &&
              ab(aB);
            appJson.format.includes("webm") &&
              appJson.format.includes("hd") &&
              ab(aC);
            appJson.format.includes("webm") &&
              appJson.format.includes("ld") &&
              ab(aD);
            if (appJson.format.includes("mp3")) {
              {
                ab(aF);
                az.predrop && ab(aG);
              }
            }
            if (appJson.format.includes("ogg")) {
              {
                ab(aH);
                az.predrop && ab(aI);
              }
            }
          }
        });
      appJson.format.includes("hd") && ab("anime/0_polo.png");
      appJson.format.includes("ld") && ab("anime/0_polo-ld.png");
      a8.fromapk
        ? (a8["image/crew.jpg"]
            ? ab("image/crew.jpg")
            : a8["image/crew.png"] && ab("image/crew.png"),
          a8["image/icon.jpg"]
            ? ab(a7.RHCCu)
            : a8["image/icon.png"] && ab("image/icon.png"))
        : (ab("image/crew.jpg"), ab("image/icon.jpg"));
      a8["image/game-bck.gif"] ? ab(a7.ylaGe) : ab("image/game-bck.jpg");
      a8[a7.dpaKj] && ab(a7.dpaKj);
      a8["image/game-front-bot.png"] && ab("image/game-front-bot.png");
      ab("image/home-screen.jpg");
      ab("image/game-picto.png");
      (!appJson.colors || appJson.colors.length < 6) &&
        (appJson.colors = gb.v1.colors);
      if (appJson.credit) {
        var ah = [];
        for (var aj in appJson.credit)
          ["process", "music", "design", a7.SBEiQ].includes(aj) &&
            ah.push(...appJson.credit[aj]);
        appJson.modders = ah;
      }
      !iZ &&
        appJson.format.includes("mp4") &&
        (appJson.format.includes("webm")
          ? (appJson.format = appJson.format.filter((az) => "mp4" !== az))
          : appJson.format.includes("ld")
            ? (appJson.format = appJson.format.filter((az) => "hd" !== az))
            : a9.push("missing webm format or low definition mp4"));
      if (a9.length)
        throw (() => {
          var TD = Tv;
          const az = new Error(a7.gNchS);
          return (
            (az.modFilesError = true),
            (az.explainError = a9.map((aA) => aA + "[%]").join("")),
            az
          );
        })();
      return (
        (a8["app.json"].file = appJson),
        (a8["app.json"].data = new Blob([JSON.stringify(appJson)], {
          type: "application/json",
        })),
        a8
      );
    }
  } catch (az) {
    throw az;
  }
}
async function x5(a6) {
  var TE = yB,
    a7 = {
      daSiG: function (ab, ag) {
        return ab !== ag;
      },
    };
  const a8 = {},
    a9 = [];
  for (const ab in a6) {
    const ag = a6[ab];
    if (true === ag.keep) {
      const ah = ag.data,
        aj = new Promise((ak, aq) => {
          var TF = TE;
          const av = new FileReader();
          av.onload = (aw) => {
            var TG = TF,
              ax = {
                jhUoH: "found bounce",
              };
            a7.daSiG("jmwMN", "jXoZD")
              ? ((a8[ab] = {
                  dataURL: aw.target.result,
                }),
                ak())
              : (a8.addClass(ax.jhUoH), a9());
          };
          av.onerror = (aw) => {
            aq(new Error('Unable to load "' + ab + '"'));
          };
          av.readAsDataURL(ah);
        });
      a9.push(aj);
    }
  }
  try {
    return (await Promise.all(a9), a8);
  } catch (ak) {
    throw ak;
  }
}
async function x6(a6, a7, a8) {
  var TH = yB,
    a9 = {
      GiFtD: "image/icon.png",
      WNvZF: function (ax, ay) {
        return ax(ay);
      },
      lpHOY: "incredimods",
      mtTCG: "write files",
    };
  const ab = gX(JSON.stringify(a6));
  a7.size = ab;
  let ag = "data:application/json;base64," + h4(JSON.stringify(a7));
  a6["app.json"].dataURL = ag;
  var ah = [],
    aj = false,
    ak = {
      version: a8?.["id"] || hq(),
      name: a7.name,
      crew: a7.credit.crewname,
      modders: a7.modders,
      date: a7.date,
      icon:
        a6["image/icon.jpg"]?.["dataURL"] || a6[a9.GiFtD]?.["dataURL"] || "",
      format: a7.format,
      size: ab,
      modio: a8 || false,
    };
  if (!window.cordova && !window.electron)
    throw new Error("writing not supported");
  try {
    var aq = await tv({
      path: "incredimods",
      file: "localmods.json",
    });
    if (!aq.hasOwnProperty("data") && !aq.hasOwnProperty("notfound"))
      throw new Error("read localmods");
    (ah = aq.data ? aq.data : ah).unshift(ak);
    var av = await tw({
        path: "incredimods",
        file: "localmods.json",
        data: ah,
      }),
      aw = await tw({
        path: a9.lpHOY,
        file: ak.version + ".json",
        data: a6,
      });
    if (!av.ok || !aw.ok) throw new Error("write mod.json file");
    aj = true;
  } catch (ax) {
    throw ax;
  }
  if (aj)
    return {
      modfile: ak,
      modslist: ah,
    };
  throw new Error(a9.mtTCG);
}
async function x1() {
  var TI = yB,
    a6 = {
      iuSGr: "data",
      MxwAD: function (a9, ab) {
        return a9(ab);
      },
      AJvih: "file",
      sZpCB: "feature not supported",
    };
  if (!window.showDirectoryPicker || !window.electron)
    throw new Error(a6.sZpCB);
  var a7 = {};
  let a8 = 0;
  try {
    const a9 = await window.showDirectoryPicker({
      desktop: "desktop",
    });
    return (
      await (async function ab(ag, ah = "") {
        var TJ = TI;
        for await (const aj of ag.values()) {
          {
            const ak = ah ? ah + "/" + aj.name : aj.name;
            if (
              a6.AJvih === aj.kind &&
              x8.includes(aj.name.toLowerCase().slice(aj.name.lastIndexOf(".")))
            ) {
              const aq = await aj.getFile();
              a8 += aq.size;
              if (a8 > 262144000) throw new Error("files exceed " + 250 + "MB");
              a7[ak] = {
                name: aj.name,
                kind: aj.kind,
                type: aq.type,
                path: ak,
                data: aq,
              };
            } else "directory" === aj.kind && (await ab(aj, ak));
          }
        }
      })(a9),
      a7
    );
  } catch (ag) {
    throw ag;
  }
}
async function xg(a6) {
  var TK = yB,
    a7 = {
      FPveK: "con",
      dpuzR: "tmpvar.v",
      jqpQg: "app.js not defined",
    };
  if (!(a6.data instanceof Blob)) throw new Error("app.js not blob");
  let a8 = xh(await a6.data.text());
  a8 = a8.replace(/\/\*[\s\S]*?\*\//g, "");
  a8 = a8.replace(/\/\/.*$/gm, "");
  a8 = a8.replace(
    new RegExp(
      "(?:" +
        [a7.FPveK, "sole"].join("") +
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
  a8 = a8.replaceAll("var app", "tmpvar");
  a8 = a8.replaceAll("versions.v", a7.dpuzR);
  const a9 = Function("let tmpvar = {};" + a8 + ";return tmpvar;")();
  if (!a9 || "object" != typeof a9) throw new Error(a7.jqpQg);
  let ab = JSON.parse(JSON.stringify(a9));
  return (
    (ab = ab.v1 || ab),
    (ab.credit = {
      crewname: "Unknown",
      process: ["Unknown"],
    }),
    (ab.colors = [
      ab?.["col0"] || gb.v1.colors[0],
      ab?.["col1"] || gb.v1.colors[1],
      ab?.["col2"] || gb.v1.colors[2],
      ab?.["col3"] || gb.v1.colors[3],
      ab?.["col4"] || gb.v1.colors[4],
      ab?.["colBck"] || gb.v1.colors[5],
    ]),
    ab.animearray &&
      ab.animearray.forEach((ag) => {
        var TL = TK;
        ag.name = ag.name.replaceAll(" ", "_");
      }),
    ab.bonusarray &&
      ab.bonusarray.forEach((ag, ah) => {
        var TM = TK;
        ag.title = ag.name;
        ag.name = ag.src
          .replaceAll(" ", "_")
          .replace(".mp4", "")
          .replace(".webm", "");
        ag.code =
          "string" == typeof ag.code ? ag.code.split(",").map(Number) : ag.code;
        ag.loop = ag.loop || 1;
        ag.svg = gb.v1.bonusarray[ah].svg;
        ag.aspire && (ag.predrop = ag.aspire);
      }),
    ab
  );
}
function xh(a6) {
  var TN = yB,
    a7 = {
      nAFFC: function (a9, ab) {
        return a9 === ab;
      },
    };
  const a8 = [
    {
      label: "app",
      regex: /var\s+app\s*=\s*(new\s+)?function\s*\(\)\s*{/g,
    },
    {
      label: "version",
      regex: /versions\.v[^\s=]*\s*=\s*{/g,
    },
  ];
  for (const { label: a9, regex: ab } of a8) {
    const ag = ab.exec(a6);
    if (ag) {
      let ah = ab.lastIndex,
        aj = 1,
        ak = false,
        aq = "",
        av = false;
      for (; ah < a6.length;) {
        const aw = a6[ah];
        if (ak) {
          av || aw !== aq || (ak = false);
          av = !av && "\\" === aw;
        } else {
          if ('"' === aw || "'" === aw) {
            ak = true;
            aq = aw;
          } else {
            if ("{" === aw) aj++;
            else {
              if ("}" === aw) {
                aj--;
                if (a7.nAFFC(0, aj)) return a6.slice(ag.index, ah + 1);
              }
            }
          }
        }
        ah++;
      }
    }
  }
  return "";
}
function xj() {
  var TO = yB;
  qy = true;
  nS.addClass("mode-random");
  tk();
  qP();
  rR(oF);
  rR(oH, true);
  rR(oI, true);
  oJ.off().on(j8.down, function (a6) {
    a6.preventDefault();
    gq(xv);
  });
  oJ.bounce();
  oJ.$svg.attr("xlink:href", "#ic-random");
  nU.addClass("fadeIn");
  oB.addClass("pointerlock");
  TweenMax.delayedCall(0.4, xq);
}
function xk() {
  var TP = yB;
  nY.$title.html(lN("txt.randomTitle"));
  nY.$name.html(lN("txt.randomText"));
  nY.addClass("fadeIn");
}
function xq() {
  var TQ = yB,
    a6 = {
      tOyNP: function (a7) {
        return a7();
      },
      mZICB: "game",
    };
  xk();
  qg.start(pM);
  tq();
  yb(a6.mZICB, "random");
}
function xv() {
  var TR = yB,
    a6 = {
      oYIlm: function (a7) {
        return a7();
      },
    };
  qy = false;
  nS.removeClass("mode-random");
  qg.stop();
  oJ.off();
  oJ.bounce();
  qM();
  nU.removeClass("fadeIn");
  oJ.$svg.attr("xlink:href", "#ic-burger");
  nY.removeClass("fadeIn");
  TweenMax.delayedCall(0.4, xw);
}
function xw() {
  var TS = yB,
    a6 = {
      gteDi: function (a7, a8, a9) {
        return a7(a8, a9);
      },
    };
  rQ(oF, true);
  !rX && (rQ(oH, true), rQ(oI, true));
  oB.removeClass("pointerlock");
}
var xx = function (a6) {
  var TT = yB,
    a7 = {
      KHjFy: function (a9, ab) {
        return a9(ab);
      },
      YAeyv: "#page-splash #sp-experience",
      JvBDF: function (a9, ab) {
        return a9(ab);
      },
      NxZUx: function (a9, ab) {
        return a9 - ab;
      },
      uYAmc: function (a9, ab) {
        return a9 != ab;
      },
    },
    a8 = this;
  this.start = function () {
    var TU = TT;
    a8.loop();
    a8.checkIfPoloMuted();
  };
  this.stop = function () {};
  this.checkIfPoloMuted = function () {
    var TV = TT;
    for (var a9 = t8(), ab = 0, ag = a9.length; ab < ag; ab++) {
      var ah = a9[ab];
      ah.getMute() && ah.unmute();
    }
  };
  this.loop = function () {
    var TW = TT,
      a9,
      ab = tb(),
      ag = t8(),
      ah = th(),
      aj = ab.length,
      ak = ag.length,
      aq = 0,
      av = h6(6),
      aw = h6(5),
      ax = h6(2),
      ay = h6(5) < 4 ? 2 : 1,
      az = false,
      aA = 0,
      aB = "ajouter";
    aB = ax > av ? "rien" : aB;
    aB = aw > av || 0 === aj ? "enlever" : aB;
    aB = !pM || ak <= 1 ? "ajouter" : aB;
    ay = !pM || ak <= 1 ? 1 : ay;
    aB = a6 ? "ajouter" : aB;
    aB = a6 && 0 === aj ? "rien" : aB;
    if (rX || rY) {
      aB = "bonus";
      s4 == rE.nbLoop && ((az = true), (aB = "enlever"));
    } else
      for (aq = 0; aq < lT; aq++) {
        var aC = qk[aq];
        if (aC.found) {
          aB = "bonus";
          aC.launchVideo();
          break;
        }
      }
    if ("ajouter" == aB) {
      aA = Math.round((h6(aj - 1) + 1) / ay);
      var aD = [];
      for (aq = 0; aq < aA; aq++) {
        a9 = t7(ab);
        aD.push(a9.id);
      }
      aD.sort();
      for (aq = 0; aq < aA; aq++) {
        ry((a9 = q8[aD[aq]]), t7(ah), 0.03 * aq);
        rz();
      }
    } else {
      if ("enlever" == aB) {
        aA = Math.round((h6(a7.NxZUx(ak, 2)) + 1) / ay);
        aA = az && ak - aA > 4 ? ak - 4 : aA;
        for (aq = 0; aq < aA; aq++)
          ((a9 = t7(ag)).getLoop() > 2 || az) && rj(a9, 0);
      }
    }
    if (a7.uYAmc("bonus", aB)) {
      {
        ak = (ag = t8()).length;
        var aE = 0;
        for (aq = 0; aq < ak; aq++) {
          var aF = ag[aq];
          aF.getLoop() > 7 && ++aE < ak && rj(aF, 0);
        }
      }
    }
  };
};
function xy() {
  var TX = yB,
    a6 = {
      iuyPo: "xlink:href",
    };
  if (rX) kL();
  else {
    tk();
    qz = true;
    nS.addClass("mode-record");
    qB = false;
    qh.init();
    qb.maxLoop = px.recmaxloop;
    qb.open("record");
    qP();
    oJ.off().on(j8.down, function (a7) {
      var TY = TX;
      a7.preventDefault();
      gq(xB);
    });
    oJ.bounce();
    oJ.$svg.attr(a6.iuyPo, "#ic-record");
    xz();
  }
}
function xz() {
  if (pM) xA();
  else {
    qB = true;
    kJ();
  }
  tq();
}
function xA() {
  var TZ = yB,
    a6 = {
      TFFhM: function (a7) {
        return a7();
      },
    };
  qB = false;
  qb.start();
  qb.onLoopsFinished = () => {
    xB();
  };
  qb.onLooping = () => {
    var U0 = TZ;
    qh.loop();
  };
  qh.start();
  yb("mix", "start_recording");
}
function xB(a6) {
  var U1 = yB,
    a7 = {
      zCSSf: function (a8) {
        return a8();
      },
    };
  oY && oY.isOpen() && "too-short" == oY.getName() && ((a6 = true), oY.close());
  if (!a6 && qb.cntLoop < qb.minLoop && !qB) {
    TweenMax.delayedCall(0.25, kK, [pM]);
    if (pM) return false;
  }
  qz = false;
  qB = false;
  nS.removeClass("mode-record");
  qb.stop();
  qb.close();
  qh.stop();
  oJ.$svg.attr("xlink:href", "#ic-burger");
  oJ.off();
  oJ.bounce();
  qM();
  !a6 && qb.cntLoop >= qb.minLoop && !qB && (tk(), tY(), sE(), kS());
}
var xC,
  xD = function () {
    var U2 = yB,
      a6 = {
        gHXcJ: function (ak, aq) {
          return ak + aq;
        },
        FigRI: "\t\t\t<bonus id='",
        NsVwE: function (ak, aq) {
          return ak - aq;
        },
        mWtdB: function (ak, aq) {
          return ak + aq;
        },
        ZxfLw: "\t\t</action>\n",
        dhSAs: function (ak, aq, av) {
          return ak(aq, av);
        },
        IMBLR: "\t\t\t<user type='",
      },
      a7,
      a8,
      a9,
      ab,
      ag,
      ah = this,
      aj = h8(pP / 1000, 2);
    this.init = function () {
      a7 = "";
      a8 = "";
      a9 = false;
      ab = 0;
      ag = {};
    };
    this.setData = function (ak) {
      ag = ak;
    };
    this.getData = function () {
      return ag;
    };
    this.getXML = function () {
      return a7;
    };
    this.start = function () {
      var U3 = U2;
      ah.init();
      a9 = true;
      ah.xmlOpen();
    };
    this.loop = function () {
      var U4 = U2;
      ah.xmlCloseAction();
      ah.xmlCloseLoop();
      ab++;
      ah.xmlOpenLoop();
      ah.xmlOpenAction();
    };
    this.stop = function () {
      var U5 = U2;
      {
        a9 = false;
        ah.xmlClose();
      }
    };
    this.xmlOpen = function () {
      var U6 = U2;
      a7 =
        "<mix version='" +
        iL.version +
        "' control='true' looptime='" +
        px.looptime +
        "'>\n";
      ah.xmlOpenLoop();
      ah.xmlOpenAction();
    };
    this.xmlClose = function () {
      var U7 = U2;
      ah.xmlCloseAction();
      ah.xmlCloseLoop();
      a7 += "</mix>\n";
    };
    this.xmlOpenLoop = function () {
      var U8 = U2;
      a8 = "\t<loop boucleA='" + !s2 + "' count='" + ab + "'>\n";
      a8 += "\t\t<stage>\n";
      if (rX)
        a8 +=
          a6.gHXcJ("\t\t\t<bonus id='", s0 - 1) +
          "' playing='true' cntBoucle='" +
          s4 +
          "' />\n";
      else {
        rY &&
          ab > 0 &&
          (a8 += a6.gHXcJ(a6.FigRI, a6.NsVwE(s0, 1)) + "' waiting='true'/>\n");
        for (var ak = 0; ak < pQ; ak++) {
          var aq = q8[ak];
          if (aq.getBusy()) {
            var av = "";
            av =
              aq.getPlaying() || 0 !== aq.getMoment() || 0 !== aq.getLoop()
                ? a6.mWtdB("\t\t\t<polo id='", aq.id) +
                  "' picto='" +
                  aq.getPicto().id +
                  "' mute='" +
                  aq.getMute() +
                  "' playing='" +
                  aq.getPlaying() +
                  "'/>\n"
                : a6.mWtdB(
                    "\t\t\t<polo id='" +
                      aq.id +
                      "' picto='" +
                      aq.getPicto().id +
                      "' mute='" +
                      aq.getMute(),
                    "' playing='true'/>\n",
                  );
            a8 += av;
          }
        }
      }
      a8 += "\t\t</stage>\n";
    };
    this.xmlCloseLoop = function () {
      var U9 = U2;
      a7 += a8 += "\t</loop>\n";
    };
    this.xmlOpenAction = function () {
      var Ub = U2;
      a8 += "\t\t<action>\n";
      0 === ab && rY && qh.xmlAction("bonus", qk[s0 - 1], true);
    };
    this.xmlCloseAction = function () {
      var Ug = U2;
      a8 += a6.ZxfLw;
    };
    this.xmlAction = function (ak, aq, av) {
      var Uh = U2;
      if (a9) {
        av = undefined !== av && av;
        var aw = h8(t3(true) / 1000, 2),
          ax = "";
        if ("bonus" == ak)
          ax += av
            ? a6.IMBLR + ak + "' bonus='" + aq.getId() + "' when='0.1'/>\n"
            : "\t\t\t<user type='" +
              ak +
              "' bonus='" +
              aq.getId() +
              "' when='" +
              aw +
              "'/>\n";
        else {
          aw = aw > aj - 0.5 ? aj : aw;
          ax +=
            "\t\t\t<user type='" +
            ak +
            "' polo='" +
            aq.id +
            "' picto='" +
            aq.getPicto().id +
            "' when='" +
            aw +
            "'/>\n";
        }
        a8 += ax;
      }
    };
  };
function xE() {
  var Uj = yB,
    a6 = {
      eEtpP: function (a7) {
        return a7();
      },
      nVMaA: function (a7, a8, a9) {
        return a7(a8, a9);
      },
      xmEKr: "#ic-close",
      qrtHZ: "txt.replayText",
    };
  qA = true;
  nS.addClass("mode-replay");
  tk();
  qP();
  oJ.off().on(j8.down, function (a7) {
    a7.preventDefault();
    gq(xG);
  });
  oJ.bounce();
  rR(oF, !pI);
  rR(oH, !pI);
  rR(oI, !pI);
  oJ.$svg.attr("xlink:href", a6.xmEKr);
  oN.off().on(j8.down, function (a7) {
    a7.preventDefault();
    gq(function () {
      var Uk = a5;
      mE.add(oN);
      xG(true);
    });
  });
  iQ && oN.hide();
  oB.addClass("pointerlock");
  pI
    ? (nS.addClass("mode-watch"), nZ.hide(), nY.addClass("fadeIn"))
    : "RvoEn" === "DyvKc"
      ? ((ah = false),
        !aj &&
          (ax ? this.mode("anime") : this.mode("waiting"),
          ay.$btcMute.removeClass("light")),
        this.sound.unmute(),
        av.xmlAction("unmute", aw))
      : (nY.addClass("fadeIn"),
        nY.$title.html(lN("txt.replayTitle")),
        nY.$name.html(lN(a6.qrtHZ)),
        iQ && nY.$name.empty(),
        nY.$dedi.empty(),
        oN.find(".txt").html(lN("bt.save")));
}
function xF() {
  var Uq = yB;
  var a8 = pI ? (null != uK.xml ? uK.xml : uK.mix) : qh.getXML();
  qj = new xU(a8);
  qb.maxLoop = qj.getTotalLoop();
  qb.bonusList = qj.getBonusList();
  TweenMax.delayedCall(0.4, function () {
    var Uv = Uq;
    qb.open("play", qj.control);
    qb.onLoopsFinished = () => {
      xG();
    };
    qb.onLooping = () => {
      var Uw = Uv;
      qj.loop();
    };
    qb.start();
    qj.start();
  });
  TweenMax.delayedCall(0.6, function () {
    tq();
  });
}
function xG(a6) {
  var Ux = yB;
  if (!sR) {
    xT();
    oJ.off();
    qA = false;
    qb.stop();
    qb.close();
    qj.stop();
    if (pI) {
      pD && sE();
      q5();
    } else {
      {
        sE();
        oJ.bounce();
        oJ.$svg.attr("xlink:href", "#ic-burger");
        nY.removeClass("fadeIn");
        if (true === a6) {
          mE.reset();
          kY();
        } else kS();
        TweenMax.delayedCall(0.4, xH);
      }
    }
    qM();
  }
}
function xH() {
  var Uz = yB;
  rQ(oF, !pI);
  rQ(oH, !pI);
  rQ(oI, !pI);
  nS.removeClass("mode-replay");
  oB.removeClass("pointerlock");
}
function xI() {
  var UA = yB,
    a6 = {
      lGZyg: "mode-watch",
    };
  xH();
  pI = false;
  nS.removeClass(a6.lGZyg);
  oJ.$svg.attr("xlink:href", "#ic-burger");
  nY.removeClass();
  nZ.show();
}
function xJ(a6) {
  var UB = yB,
    a7 = {
      PYbAv: "data-key",
      XXpnp: "data-date",
      OWuon: function (ak, aq) {
        return ak + aq;
      },
      RJizj: " islatest",
      eOpmV: "nbview",
      Unxoz: function (ak) {
        return ak();
      },
    };
  undefined !== a6.type && a6.stopPropagation();
  var a8,
    a9 = undefined === a6.type ? a6 : null,
    ab = hy(a9);
  ab &&
    (a9 = vL(
      (a8 = $(a6.currentTarget).parent().parent())
        .attr(a7.PYbAv)
        .replace("mix-", ""),
    ));
  if (hy(a9))
    oW.open(lN("pop.notFoundText"), lN("pop.notFoundTitle"), [lN("bt.ok")]);
  else {
    pI = true;
    uK = a9;
    nY.$title.html(a9.title);
    nY.$name.html(lN("txt.createdBy").split("%{name}").join(a9.name));
    nY.$dedi.html(
      "" == a9.dedi ? "" : lN("txt.dedicatedTo").split("%{name}").join(a9.dedi),
    );
    nY.$date.html(t2(a9.datedb));
    nY.$date.attr(a7.XXpnp, a9.datedb);
    nY.find(".mixbanner").attr("class", "mixbanner");
    nY.find(".stat").empty();
    if (ab) {
      var ag = a8.find(".stat").html();
      nY.find(".stat").html(ag);
      var ah = nY.find(".dj .box-flag");
      a9.country
        ? ah
            .find(".fflag")
            .removeClass()
            .addClass(a7.OWuon("fflag fflag-", a9.country.toUpperCase()))
        : ah.hide();
      var aj = "";
      aj += a8.hasClass("ismymix") ? " ismymix" : "";
      aj += a8.hasClass("isfavoris") ? " isfavoris" : "";
      aj += a8.hasClass("istop50") ? " istop50" : "";
      aj += a8.hasClass("islatest") ? a7.RJizj : "";
      aj += a8.hasClass("isprivate") ? " isprivate" : "";
      nY.find(".mixbanner").addClass(aj);
      !a8.hasClass("ismymix") &&
        !uK.mymix &&
        nY.$dj.addClass("enabled") &&
        nY.$dj.off().on(j8.down, vk);
    } else
      nY.find(".stat").html(
        "\n\t\t\t\t<div class='boxstat liked'><div class='txt'>" +
          h9(a9.nblike) +
          "</div><div class='bck'><svg class='svg-box'><use xlink:href='#ic-like'></use></svg></div></div>\n\t\t\t\t<div class='boxstat viewed'><div class='txt'>" +
          h9(a9.nbview) +
          "</div><div class='bck'><svg class='svg-box'><use xlink:href='#ic-eye'></use></svg></div></div>\n\t\t\t",
      );
    !uK.mymix &&
      (oO.removeClass("liked already disabled"),
      oO.off().on(j8.down, xK),
      a9.liked && oO.addClass("liked"),
      pD || xL(a7.eOpmV));
    q3();
  }
}
function xK(a6) {
  var UC = yB,
    a7 = {
      Qjvmp: "zngyq",
      RpTmF: "pop.noNetworkVotedText",
    };
  a6.preventDefault();
  if (oO.hasClass("disabled")) return false;
  if (iU) {
    oO.addClass("disabled");
    mE.add(oO);
    TweenMax.delayedCall(0.5, function () {
      var UD = UC;
      uK.liked
        ? (!(function () {
            var UE = UD;
            oO.removeClass("liked");
            TweenMax.delayedCall(0.5, function () {
              var UF = UE;
              oO.removeClass("disabled");
            });
          })(),
          xL("nbunlike"))
        : "pxije" === a7.Qjvmp
          ? ((aC = aD.replaceAll(aE, aF)),
            (aG[aH] = aI),
            (aJ[aK].path = aL),
            (aM[aN].name = aO.name.replaceAll(aP, aQ)),
            delete aR[aS])
          : (!(function () {
              var UG = UD;
              "sWlTO" !== "gMNWV"
                ? (oO.addClass("liked"),
                  TweenMax.delayedCall(0.5, function () {
                    var UH = UG;
                    "tUnXv" === "tUnXv"
                      ? oO.removeClass("disabled")
                      : !aw &&
                        ((aH = ~aI.type.indexOf("touch") ? aJ : aK).on(
                          aL.up,
                          aM.touchEnd,
                        ),
                        (aN = aO()),
                        aP(aQ));
                  }))
                : (a7.addClass("unlock"), (this.unlock = true));
            })(),
            xL("nblike"));
    });
  } else oW.open(lN(a7.RpTmF), lN("pop.noNetworkTitle"), [lN("bt.ok")]);
}
function xL(a6) {
  var UI = yB,
    a7 = {
      QgRmY: function (a9, ab) {
        return a9(ab);
      },
      FEmPD: "pop.alreadyVotedText",
      eFYru: "popIn",
      aGfCj: "POST",
    },
    a8 = k7();
  a8.mixid = uK.id;
  a8.row = a6;
  iU &&
    $.ajax({
      type: a7.aGfCj,
      url: iM + "ph4/api.php?q=mix-save-stat",
      data: a8,
      dataType: "json",
      crossdomain: true,
      success: function (a9) {
        var UJ = UI;
        kg(a9);
        switch (a9.info) {
          case "view ok":
            uK.viewed = true;
            break;
          case "like ok":
            uK.liked = true;
            uK.nblike++;
            break;
          case "unlike ok":
            delete uK.liked;
            uK.nblike--;
            uK.nblike = uK.nblike < 0 ? 0 : uK.nblike;
            break;
          case "already liked":
            oW.open(lN(a7.FEmPD), lN("pop.alreadyVotedTitle"), [lN("bt.ok")]);
            oO.addClass("already liked");
            uK.liked = true;
        }
        ("nblike" == a9.row || "nbunlike" == a9.row) &&
          (mE.reset(),
          (nY.$like = nY.find(".stat .liked")),
          nY.$like
            .find(".bck")
            .addClass(a7.eFYru)
            .one(iF, function (ab) {
              var UK = UJ;
              $(ab.target).removeClass(_classname);
            }),
          nY.$like.find(".txt").text(h9(uK.nblike)),
          pD || u8.find(".stat .liked .txt").text(h9(uK.nblike)));
      },
      error: function (a9) {},
    });
}
var xN = false;
function xO() {
  var UL = yB;
  oB[0].addEventListener(j8.down, xP);
}
function xP(a6) {
  var UM = yB,
    a7 = {
      qZTti: function (ab, ag) {
        return ab(ag);
      },
    };
  a6.preventDefault();
  if (!xN) {
    clearTimeout(xC);
    oB[0].removeEventListener(j8.move, xS);
    oB[0].addEventListener(j8.move, xS);
    document.body.removeEventListener(j8.up, xQ);
    document.body.addEventListener(j8.up, xQ);
    qb.openBig();
    xS(a6);
    sS();
  }
}
function xQ(a6) {
  var UN = yB;
  a6.preventDefault();
  clearTimeout(xC);
  oB[0].removeEventListener(j8.move, xS);
  document.body.removeEventListener(j8.up, xQ);
  qb.openNormal();
  xC = setTimeout(xR, 400);
}
function xR() {
  var UO = yB;
  xN = true;
  sT((xM = qb.cntLoop));
  setTimeout(function () {
    xN = false;
  }, 200);
}
function xS(a6) {
  var UP = yB;
  a6 = "targetTouches" in a6 ? a6.targetTouches[0] : a6;
  var a7 = nT[0].offsetLeft,
    a8 = a6.pageX - a7,
    a9 = Math.floor((qb.maxLoop * a8) / (document.body.clientWidth - 2 * a7));
  a9 = (a9 = a9 < 0 ? 0 : a9) > qb.maxLoop - 1 ? qb.maxLoop - 1 : a9;
  qb.seek(a9);
}
function xT() {
  var UQ = yB;
  nY.$dj.off();
  nY.$dj.removeClass("enabled");
  oB[0].removeEventListener(j8.down, xP);
  oB[0].removeEventListener(j8.move, xS);
  document.body.removeEventListener(j8.up, xQ);
  xM = 0;
  clearTimeout(xC);
}
var xU = function (a6) {
  var UR = yB,
    a7 = {
      cBUnL: function (ax, ay, az) {
        return ax(ay, az);
      },
      SGsdG: "ueWQF",
      SgDdU: function (ax, ay) {
        return ax(ay);
      },
      oWjYv: function (ax, ay) {
        return ax == ay;
      },
      Wzpnb: function (ax, ay) {
        return ax(ay);
      },
      bwnCr: function (ax, ay) {
        return ax === ay;
      },
      zvVBQ: function (ax, ay) {
        return ax(ay);
      },
    },
    a8,
    a9,
    ab,
    ag,
    ah,
    aj,
    ak,
    aq,
    av = this;
  this.control = true;
  this.reloop = false;
  this.waitForReloop = false;
  this.init = function () {
    var US = UR;
    {
      a8 = $.parseXML(a6);
      if ((a9 = $(a8)).find("compo").length > 0) {
        ag = true;
        var ax = xV(a6);
        a8 = $.parseXML(ax);
        a9 = $(a8);
      }
      ab = a9.find("mix");
      ah = (!iD || !pD) && "true" === ab.attr("control");
      aj = ab.children().length;
      ak = h8(pP / 1000, 2);
      aq = 0;
      if (ah) {
        var ay = [];
        a9.find("user[type=bonus]").each(function () {
          var UT = US;
          ay.push(parseInt($(this).attr("bonus")));
        });
        (ay = gz(ay)).length <= px.bonusarray.length ? xO() : (ah = false);
      }
      this.control = ah;
      this.reloop = false;
      this.waitForReloop = false;
    }
  };
  this.getTotalLoop = function () {
    return aj;
  };
  this.start = function () {
    var UU = UR;
    av.loop();
  };
  this.stop = function () {
    var UV = UR;
    "ueWQF" === a7.SGsdG
      ? (TweenMax.killTweensOf(av.appendPolo),
        TweenMax.killTweensOf(av.removePolo),
        TweenMax.killTweensOf(av.mutePolo),
        TweenMax.killTweensOf(av.unmutePolo),
        TweenMax.killTweensOf(av.launchBonus),
        TweenMax.killTweensOf(av.soloPolo),
        (this.control = false),
        (av.reloop = false),
        (av.waitForReloop = false))
      : (a9.preventDefault(), ab(ag));
  };
  this.loop = function (ax) {
    var UW = UR,
      ay = {
        utyJk: function (aE) {
          return aE();
        },
        pUzDh: function (aE, aF) {
          return aE === aF;
        },
        HZxAV: function (aE, aF) {
          return aE(aF);
        },
        sGNAM: "playing",
        DrBnt: function (aE, aF) {
          return aE(aF);
        },
      };
    hz(ax) && ((aq = ax), (av.reloop = true));
    if (aq == aj) xG();
    else {
      {
        var az = a9.find('loop[count="' + aq + '"]');
        if (0 === aq || av.reloop) {
          s2 = a7.oWjYv("true", az.attr("boucleA"));
          var aA = az.find("stage"),
            aB = 0;
          $(aA)
            .children()
            .each(function (aF) {
              var UX = UW,
                aG = {
                  IskIb: "https://www.",
                  MWFsL: function (aT) {
                    var UY = UX;
                    return aT();
                  },
                  yYOjS: "fluid",
                  aRIym: "bt.ok",
                },
                aH = this.tagName;
              if ("polo" == aH) {
                if (ay.pUzDh("KIHIg", "KIHIg")) {
                  var aI = Number($(this).attr("id")),
                    aJ = Number($(this).attr("picto")),
                    aK = "true" == $(this).attr("mute"),
                    aL = -1 == aI ? q8[aF] : q8[aI],
                    aM = q9[aJ],
                    aN = av.reloop ? 0 : 0.03,
                    aO = !!av.reloop;
                  av.appendPolo(aL, aM, aB * aN, aO);
                  "false" == $(this).attr(ay.sGNAM) && (aL.waitOneLoop = true);
                  aK && av.mutePolo(aL);
                  aB++;
                } else {
                  var aW =
                    "<div class='formline'><div class='selectarea'>" +
                    aq.replace(aG.IskIb, "") +
                    "</div></div>" +
                    (av?.["mymix"] ? "" + aw("pop.shareShareTop50") : "");
                  ax.open(
                    aW,
                    ay("bt.link"),
                    [az(aG.aRIym)],
                    [],
                    false,
                    false,
                    "dialog-clipboard",
                  );
                  aA.$pop.addClass(aG.yYOjS);
                  aB();
                  aG.MWFsL(aC);
                }
              }
              if (aq > 0 && "bonus" == aH) {
                var aP = Number($(this).attr("id")),
                  aQ = "true" === $(this).attr("playing"),
                  aR = "true" === $(this).attr("waiting"),
                  aS = Number($(this).attr("cntBoucle"));
                aR
                  ? TweenMax.delayedCall(0.1, av.launchBonus, [aP])
                  : aQ && av.launchBonus(aP, aS, true);
              }
            });
          if (ag) {
            var aC = t9();
            1 == aC.length && t8().length > 1 && aC[0].setSolo(true);
          }
          av.reloop = false;
        }
        var aD = az.find("action");
        $(aD)
          .children()
          .each(function () {
            var UZ = UW;
            if ("user" == this.tagName) {
              var aF = $(this).attr("type"),
                aG = h8(Number($(this).attr("when")), 2);
              aG = aG > ak ? ak : aG;
              if ("bonus" == aF) {
                var aH = Number($(this).attr("bonus"));
                aH = ag ? aH - 1 : aH;
                aG = 0 === aG ? 0.1 : aG;
                aG = rW && aG < 0.5 ? aG + 0.5 : aG;
                TweenMax.delayedCall(aG, av.launchBonus, [aH]);
              } else {
                var aI = Number($(this).attr("polo")),
                  aJ = Number($(this).attr("picto")),
                  aK =
                    -1 == aI
                      ? {
                          fromFlash: true,
                        }
                      : q8[aI],
                  aL = q9[aJ];
                "append" == aF
                  ? TweenMax.delayedCall(aG, av.appendPolo, [aK, aL])
                  : "remove" == aF
                    ? TweenMax.delayedCall(aG, av.removePolo, [aK, aL])
                    : "mute" == aF
                      ? TweenMax.delayedCall(aG, av.mutePolo, [aK, aL])
                      : "unmute" == aF &&
                        TweenMax.delayedCall(aG, av.unmutePolo, [aK, aL]);
                ag &&
                  "solo" == aF &&
                  TweenMax.delayedCall(aG, av.soloPolo, [aL]);
              }
            }
          });
        aq++;
      }
    }
  };
  this.getBonusList = function () {
    var V0 = UR,
      ax = [];
    return (
      $(a9)
        .find("bonus[playing='true']")
        .each(function () {
          var V1 = V0;
          ax.push({
            id: parseInt($(this).attr("id")),
            loopIndex: parseInt($(this).parent().parent().attr("count")),
          });
        }),
      ax
    );
  };
  this.appendPolo = function (ax, ay, az, aA) {
    var V2 = UR;
    true === ax.fromFlash && (ax = tb()[0]);
    ry(ax, ay, az, aA);
    rz();
  };
  this.removePolo = function (ax, ay) {
    var V3 = UR;
    a7.bwnCr(true, ax.fromFlash) && (ax = ay.polo);
    ax.getBusy() && r3(ax);
  };
  this.mutePolo = function (ax, ay) {
    var V4 = UR;
    true === ax.fromFlash && (ax = ay.polo);
    ax.getBusy() && (r4(ax), ag && aw());
  };
  this.unmutePolo = function (ax, ay) {
    var V5 = UR;
    true === ax.fromFlash && (ax = ay.polo);
    ax.getBusy() && (r5(ax), ag && aw());
  };
  this.launchBonus = function (ax, ay, az) {
    var V6 = UR;
    hz(qk[ax]) && (az ? sV(ax, ay) : qk[ax].launchVideo());
  };
  this.soloPolo = function (ax) {
    var V7 = UR;
    {
      if (ag) {
        var ay = ax.polo;
        if (ay.getBusy()) {
          if (ay.getSolo()) {
            ay.setSolo(false);
            rg();
          } else {
            for (var az = t8(), aA = 0, aB = az.length; aA < aB; aA++)
              az[aA].setSolo(false);
            ay.setSolo(true);
            r6();
          }
        }
      }
    }
  };
  function aw() {
    var V8 = UR,
      ax,
      ay = t8(),
      az = t9();
    if (az.length > 1) {
      for (ax in ay) ay[ax].setSolo(false);
    } else {
      if (1 == ay.length) ay[0].setSolo(false);
      else {
        if (ay.length > 1 && a7.oWjYv(1, az.length)) {
          for (ax in ay) ay[ax].setSolo(false);
          az[0].setSolo(true);
        }
      }
    }
  }
  hz(a6) && this.init();
};
function xV(a6) {
  var V9 = yB,
    a7 = {
      FgvdO: '" mute="',
      XQhlW: "boucle",
      hZFYo: '<mix version="flash">\n',
    },
    a8 = $.parseXML(a6),
    a9 = $(a8).find("compo"),
    ab = "true" === a9.attr(a7.XQhlW),
    ag = a7.hZFYo;
  return (
    a9.children().each(function (ah) {
      var Vb = V9,
        aj = {
          eHeew: function (aw, ax) {
            return aw === ax;
          },
          ElHwW: function (aw, ax) {
            return aw(ax);
          },
          KSoXz: function (aw, ax) {
            return aw === ax;
          },
          PNyUY: function (aw, ax) {
            return aw != ax;
          },
          FpCfc: function (aw, ax) {
            return aw(ax);
          },
          CyRMd: a7.FgvdO,
          rtXBC: '" />\n',
          VjaIW: '" polo="-1" picto="',
        },
        ak = '\t<loop boucleA="' + ab + '" count="' + ah + '">\n',
        aq = "\t\t<stage>\n",
        av = "\t\t<action>\n";
      $(this)
        .children()
        .each(function (aw) {
          var Vg = Vb,
            ax = $(this),
            ay = ax.find("polo"),
            az = ax.attr("type"),
            aA = ay.attr("picto"),
            aB = aj.eHeew("0", ay.attr("vol")),
            aC = ay.attr("nbBoucle") > 0,
            aD = ax.find("moment").attr("seconde"),
            aE = "";
          aD = h8(Number(aD), 2).toString();
          aE =
            (az =
              "mute" ===
                (az =
                  "mute" !==
                    (az =
                      "supprimer" ===
                      (az = aj.KSoXz("ajouter", az) ? "append" : az)
                        ? "remove"
                        : az) || aB
                    ? az
                    : "mute") && aB
                ? "unmute"
                : az).indexOf("bonus") > -1
              ? az.split("bonus").join("")
              : aE;
          az = aj.PNyUY("", aE) ? "bonus" : az;
          aA = Number(aA.split("picto").join(""));
          if (2 == Number(pF))
            switch (aA) {
              case 0:
                aA = 5;
                break;
              case 1:
                aA = 6;
                break;
              case 2:
                aA = 7;
                break;
              case 3:
                aA = 8;
                break;
              case 4:
                aA = 9;
                break;
              case 5:
                aA = 0;
                break;
              case 6:
                aA = 1;
                break;
              case 7:
                aA = 2;
                break;
              case 8:
                aA = 3;
                break;
              case 9:
                aA = 4;
            }
          if (0 == ah && "0" === aD)
            aq +=
              '\t\t\t<polo id="-1" picto="' +
              aA +
              aj.CyRMd +
              aB +
              '" playing="' +
              aC +
              aj.rtXBC;
          else {
            {
              var aF =
                '\t\t\t<user type="' +
                az +
                aj.VjaIW +
                aA +
                '" when="' +
                aD +
                aj.rtXBC;
              av += aF =
                "bonus" === az
                  ? '\t\t\t<user type="' +
                    az +
                    '" bonus="' +
                    aE +
                    '" when="' +
                    aD +
                    '" />\n'
                  : aF;
            }
          }
        });
      ak += (aq += "\t\t</stage>\n") + (av += "\t\t</action>\n");
      ag += ak += "\t</loop>\n";
      ab = !ab;
    }),
    hb((ag += "</mix>"))
  );
}
function xW() {
  var Vh = yB,
    a6 = {
      rxzfX: function (ay, az) {
        return ay > az;
      },
      OnqpI: "compo",
      qSMyE: "dAsAS",
    },
    a7 = uK.xml || uK.mix,
    a8 = $.parseXML(a7),
    a9 = $(a8),
    ab = a9.find("mix"),
    ag = false;
  a6.rxzfX(a9.find(a6.OnqpI).length, 0) &&
    ("UssQv" !== a6.qSMyE
      ? ((ag = true),
        (a7 = xV(uK.xml)),
        (uK.xml = a7),
        (a8 = $.parseXML(a7)),
        (ab = (a9 = $(a8)).find("mix")))
      : a7.app.exitApp());
  var ah = [],
    aj = [],
    ak = [];
  ab.children().each(function (az) {
    var Vj = Vh;
    0 === az &&
      $(this)
        .find("stage")
        .each(function (aA) {
          $(this)
            .children()
            .each(function (aB) {
              aq($(this));
            });
        });
    $(this)
      .find("action")
      .each(function (aA) {
        var Vk = Vj;
        $(this)
          .children()
          .each(function (aB) {
            aq($(this));
          });
      });
  });
  function aq(az) {
    var Vm = Vh;
    if ("bonus" === az.attr("type")) {
      var aA = Number(az.attr("bonus"));
      gB(aj, (aA = ag ? aA - 1 : aA)) || aj.push(aA);
    } else {
      var aB = Number(az.attr("picto"));
      gB(ah, aB) || ah.push(aB);
    }
  }
  ah = ah.sort(function (az, aA) {
    return az - aA;
  });
  aj = aj.sort(function (az, aA) {
    return az - aA;
  });
  var av,
    aw,
    ax = px.animearray[ah[0]];
  for (av = 0, aw = px.animearray.length; av < aw; av++)
    gB(ah, av) || (px.animearray[av] = ax);
  for (av = 0, aw = aj.length; av < aw; av++) ak.push(px.bonusarray[aj[av]]);
}
var xX,
  xY,
  xZ = false,
  y0 = null;
function y1() {
  return false;
}
function a5(a, b) {
  var c = a4();
  return (
    (a5 = function (d, e) {
      d = d - 180;
      var f = c[d];
      return f;
    }),
    a5(a, b)
  );
}
function y2() {
  return false;
}
function y1() {
  var Vq = yB;
  hz(y0) ? y0.terminate() : (xZ = true);
}
function y2(a6, a7) {
  var Vv = yB,
    a8 = {
      yyWrZ: function (aC, aD) {
        return aC * aD;
      },
      umyDB: function (aC, aD) {
        return aC < aD;
      },
      MNbWW: function (aC, aD) {
        return aC(aD);
      },
      LiojN: "#bt-save-file",
      IPjsi: function (aC, aD) {
        return aC + aD;
      },
    },
    a9 = new AudioContext();
  xZ = false;
  y0 = null;
  var ab,
    ag,
    ah = $($.parseXML(a6.xml)).find("mix"),
    aj = a7.find("#convert-loader-box"),
    ak = aj.find(".progress-bar"),
    aq = a7.find(a8.LiojN),
    av = a7.find(".spinner-box"),
    ay = [],
    az = [],
    aA =
      "incredibox-v" +
      px.version +
      "-" +
      hj(a6.title) +
      "-320kbps" +
      (a6.online ? "-" + a6.id : "") +
      "." +
      "mp3";
  aA = iR
    ? a8.IPjsi("incredimod-" + hj(px.name) + "-" + hj(a6.title), "-320kbps") +
      (a6.online ? "-" + a6.id : "") +
      "." +
      "mp3"
    : aA;
  var aB = 0;
  for (aB = 0; aB < lQ; aB++) ay.push([lO.sound[aB].sndA, lO.sound[aB].sndB]);
  for (aB = 0; aB < lR; aB++) az.push([lO.bonus[aB].snd, lO.bonus[aB].predrop]);
  !(function () {
    var Vw = Vv,
      aC = {
        FgBeP: "when",
        vrsex: function (aK, aL) {
          return a8.yyWrZ(aK, aL);
        },
      },
      aD,
      aE,
      aF = [],
      aG = 0,
      aH = false,
      aI = false;
    $(ah).children().length;
    $(ah)
      .children()
      .each(function (aK) {
        var Vx = Vw,
          aL = {
            dMFzn: function (aS, aT) {
              return aS > aT;
            },
            XDyds: function (aS, aT) {
              return aS >= aT;
            },
            FMXyJ: "TKshV",
            pjHVo: function (aS, aT) {
              return aS(aT);
            },
          },
          aM = "true" == $(this).attr("boucleA"),
          aN = $(this).find("stage"),
          aO = $(this).find("action"),
          aP = [],
          aQ = aM ? 0 : 1,
          aR = !px.bonusloopA || aM;
        aH && aR && ((aH = false), (aI = true), aF.push(az[aD][0]));
        aI &&
          ++aG > px.bonusarray[aD].loop &&
          ((aG = 0), (aI = false), (aD = undefined), (aE = undefined));
        !aI &&
          (aN.children().each(function (aS) {
            var Vy = Vx;
            if ("polo" == this.tagName) {
              var aT = Number($(this).attr("picto")),
                aU = "true" == $(this).attr("playing"),
                aV = "true" == $(this).attr("mute"),
                aW = [];
              if (aU) {
                var aX = ay[aT][aQ];
                aV &&
                  aW.push({
                    when: 0,
                    type: "mute",
                  });
                aO.find("user[picto='" + aT + "']").each(function (aY) {
                  var Vz = Vy,
                    aZ = $(this).attr("type"),
                    b0 = Number($(this).attr("when"));
                  "append" != aZ &&
                    aW.push({
                      when: b0,
                      type: aZ,
                    });
                });
                aW.length > 0 &&
                  (aX = (function (aY, aZ, b0) {
                    var VA = Vy;
                    for (
                      var b1 = aY.numberOfChannels,
                        b2 = aY.duration,
                        b3 = a9.createBuffer(
                          b1,
                          a9.sampleRate * b2,
                          a9.sampleRate,
                        ),
                        b4 = 0;
                      b4 < b1;
                      b4++
                    ) {
                      for (
                        var b5 = b3.getChannelData(b4),
                          b6 = aY.getChannelData(b4),
                          b7 = b6.length,
                          b8 = 0,
                          b9 = aZ,
                          bb = b9,
                          bg = [],
                          bh = 0;
                        bh < b0.length;
                        bh++
                      ) {
                        var bj = b0[bh].when,
                          bk = Math.round((bj * b7) / b2);
                        bg.push([bk, b0[bh].type]);
                      }
                      for (
                        var bq = aL.dMFzn(bg.length, 0), bv = 0;
                        bv < b7;
                        bv++
                      ) {
                        bq &&
                          aL.XDyds(bv, bg[b8][0]) &&
                          ((b9 = "mute" == bg[b8][1] || "remove" == bg[b8][1]),
                          ++b8 >= bg.length &&
                            (aL.FMXyJ !== "qvenI"
                              ? ((bq = false),
                                Math.round((100 * bv) / b7) > 95 && (b9 = bb))
                              : (ak.$popup
                                  .find(".formzone .formline:visible input")
                                  .each(function (bx) {
                                    var by = aB(this);
                                    aC.push({
                                      toFocus: by,
                                      onEnter: function () {
                                        var VB = a5;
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
                                ay.$popup.find(".bt").each(function (bx) {
                                  var VC = VA;
                                  aB.push({
                                    toFocus: aC(this),
                                  });
                                }))),
                          (bb = b9));
                        b9 ? (b5[bv] = 0) : (b5[bv] += b6[bv]);
                      }
                    }
                    return b3;
                  })(aX, aV, aW));
                aP.push(aX);
              }
            }
          }),
          aO.find("user[type='bonus']").each(function (aS) {
            var VD = Vx;
            aH = true;
            aD = Number($(this).attr("bonus"));
            aE = Number($(this).attr("when"));
          }),
          aH &&
            (aO.find("user[type='remove']").each(function (aS) {
              var VE = Vx,
                aT = Number($(this).attr("picto"));
              Number($(this).attr(aC.FgBeP)) > aE &&
                (function (aU, aV) {
                  var VF = VE;
                  for (var aW = 0; aW < aV.length; aW++)
                    if (aU == aV[aW]) return true;
                  return false;
                })(aT + 1, px.bonusarray[aD].code) &&
                ((aH = false), (aE = undefined));
            }),
            (aE = 0)),
          aH && ((px.bonusloopA && aM) || aP.push(az[aD][1])),
          aF.push(
            (function (aS) {
              var VG = Vx;
              for (var aT = aS.length, aU = 0, aV = 0, aW = 0; aW < aT; aW++) {
                aS[aW].numberOfChannels > aU && (aU = aS[aW].numberOfChannels);
                aS[aW].duration > aV && (aV = aS[aW].duration);
              }
              for (
                var aX = a9.createBuffer(
                    aU,
                    aC.vrsex(a9.sampleRate, aV - 0),
                    a9.sampleRate,
                  ),
                  aY = 0;
                aY < aT;
                aY++
              )
                for (var aZ = 0; aZ < aS[aY].numberOfChannels; aZ++)
                  for (
                    var b0 = aX.getChannelData(aZ),
                      b1 = aS[aY].getChannelData(aZ),
                      b2 = 0;
                    b2 < b1.length;
                    b2++
                  )
                    b0[b2] += b1[b2];
              return aX;
            })(aP),
          ));
      });
    if (!xZ) {
      var aJ = (function (aK) {
        var VH = Vw;
        for (var aL = aK.length, aM = [], aN = 0, aO = 0; aO < aL; aO++) {
          aM.push(aK[aO].numberOfChannels);
          aN += aK[aO].duration;
        }
        aN = Math.ceil(aN);
        for (
          var aP = aM.reduce(function (aW, aX) {
              return Math.min(aW, aX);
            }),
            aQ = a9.createBuffer(
              aP,
              a8.yyWrZ(a9.sampleRate, aN),
              a9.sampleRate,
            ),
            aR = 0;
          aR < aP;
          aR++
        )
          for (
            var aS = aQ.getChannelData(aR), aT = 0, aU = 0;
            a8.umyDB(aU, aL);
            aU++
          ) {
            var aV = aK[aU].getChannelData(aR);
            aS.set(aV, aT);
            aT += aV.length;
          }
        return aQ;
      })(aF);
      !(function (aK, aL) {
        var VI = Vw;
        {
          for (var aM = aK.numberOfChannels, aN = 0; aN < aM; aN++)
            for (
              var aO = aK.getChannelData(aN),
                aP = 0,
                aQ = 0,
                aR = 0,
                aS = aO.length;
              aR < aS;
              aR++
            ) {
              aO[aR] > aP && (aP = aO[aR]);
              aO[aR] < aQ && (aQ = aO[aR]);
              aO[aR] > aL && ((aO[aR] = aL), 0);
              aO[aR] < -aL && ((aO[aR] = -aL), 0);
            }
        }
      })(aJ, 0.9);
      !(function (aK) {
        var VJ = Vw,
          aL = {
            nUlyC: "zFzQa",
            BqhmL: "hide",
            VusWn: function (aP, aQ) {
              return aP < aQ;
            },
          },
          aM = 0;
        y0 = new Worker("js/libs/convert-worker.js");
        var aO = {
          sampleR: aK.sampleRate,
          numberC: aK.numberOfChannels,
          leftData: aK.getChannelData(0),
          rightData: aK.getChannelData(1),
          lng: aK.length,
          kbps: 320,
          typeToExport: "mp3",
        };
        y0.postMessage([aO]);
        y0.onmessage = function (aP) {
          var VK = VJ,
            aQ = aP.data;
          if ("msg" == aQ.type) {
            aM++;
            var aR = Math.floor((100 * aM) / 40);
            aR = (aR = aL.VusWn(aR, 5) ? 5 : aR) > 100 ? 100 : aR;
            ak.css({
              width: aR + "%",
            });
          } else {
            y0.terminate();
            !(function (aS) {
              var VL = VK;
              ab = new Blob(aS, {
                type: "audio/mp3",
              });
              window.cordova && cordova.plugins && cordova.plugins.saveDialog
                ? (oY.$icon.trigger(j8.down),
                  cordova.plugins.saveDialog
                    .saveFile(ab, aA)
                    .then((aT) => {})
                    .catch((aT) => {
                      var VM = VL;
                      "The dialog has been cancelled" != aT &&
                        kB({
                          error: "file plugin failed",
                        });
                    }))
                : "zFzQa" !== aL.nUlyC
                  ? a9[ab].getSolo() && ag++
                  : ((ag = window.URL.createObjectURL(ab)),
                    aj.addClass(aL.BqhmL),
                    aq
                      .attr("href", ag)
                      .attr("download", aA)
                      .addClass("enabled"));
            })(aQ.val);
            y0 = null;
            a9.close();
            a9 = null;
          }
        };
      })(aJ);
      av.addClass("hide");
      aj.addClass("show");
    }
  })();
}
function y5() {}
function y6(a6, a7, a8) {
  a8 && a8();
}
function y9() {}
function yb(a6, a7, a8) {}
function yg() {
  var VN = yB;
  px && px.custom && px.custom.snowing && yh();
}
function yh() {
  var VO = yB,
    a6 = {
      sGgAQ: function (ag, ah) {
        return ag * ah;
      },
      BqxHB: function (ag, ah) {
        return ag + ah;
      },
      SvlVK: "iJiFR",
    };
  const a7 = document.createElement("canvas"),
    a8 = a7.getContext("2d");
  a7.style.position = "fixed";
  a7.style.top = "0";
  a7.style.left = "0";
  a7.style.pointerEvents = "none";
  a7.width = window.innerWidth;
  a7.height = window.innerHeight;
  document.body.appendChild(a7);
  window.addEventListener("resize", () => {
    var VP = VO;
    a7.width = window.innerWidth;
    a7.height = window.innerHeight;
  });
  class a9 {
    constructor() {
      var VQ = VO;
      this.radius = 3 * Math.random() + 1;
      this.x = Math.random() * a7.width;
      this.y = Math.random() * -a7.height;
      this.speed = a6.sGgAQ(1, Math.random()) + 0.5;
      this.wind = 0.5 * Math.random() - 0.25;
      this.opacity = a6.BqxHB(0.6 * Math.random(), 0.4);
    }
    ["update"]() {
      var VR = VO;
      {
        this.x += this.wind;
        this.y += this.speed;
        this.y - this.radius > a7.height &&
          (a6.SvlVK === "UdTzx"
            ? (a8.$icon.off(), a9())
            : ((this.y = -this.radius), (this.x = Math.random() * a7.width)));
        this.x - this.radius > a7.width
          ? (this.x = -this.radius)
          : this.x + this.radius < 0 && (this.x = a7.width + this.radius);
      }
    }
    ["draw"]() {
      var VS = VO;
      a8.beginPath();
      a8.arc(this.x, this.y, this.radius, 0, 2 * Math.PI);
      a8.fillStyle = "rgba(255, 255, 255, " + this.opacity + ")";
      a8.fill();
    }
  }
  const ab = Array.from(
    {
      length: 100,
    },
    () => new a9(),
  );
  !(function ag() {
    var VT = VO;
    a8.clearRect(0, 0, a7.width, a7.height);
    ab.forEach((ah) => {
      var VU = VT;
      ah.update();
      ah.draw();
    });
    requestAnimationFrame(ag);
  })();
}
