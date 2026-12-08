const fs = require('fs');

const SRC = '/tmp/opencode/restored/game-engine/incredibox-engine.js';
const DST = '/tmp/opencode/www_full/assets/www/js/deobf-engine.js';
const HTML_SRC = '/tmp/opencode/www_full/assets/www/app.html';
const HTML_DST = '/tmp/opencode/www_full/assets/www/app-deobf-browser.html';

// Хост API-сервера (по умолчанию — IP этой машины; можно переопределить через HOST_IP)
const HOST_IP = process.env.HOST_IP || '10.0.0.4';
const API_BASE = `http://${HOST_IP}:8090/`;
console.log('API_BASE =', API_BASE);

let code = fs.readFileSync(SRC, 'utf8');

// 1) baseUrl -> локальный backend
const before = code;
code = code.replace('baseUrl = "https://www.incredibox.com/",', `baseUrl = "${API_BASE}",`);
if (code === before) { console.error('baseUrl не найден!'); process.exit(1); }
console.log('baseUrl заменён');
if (code === before) { console.error('baseUrl не найден!'); process.exit(1); }
console.log('baseUrl заменён');

// 2) validateEnvironment: разрешить localhost/127.0.0.1 для http
const envStart = code.indexOf('function validateEnvironment()');
if (envStart < 0) { console.error('validateEnvironment не найден'); process.exit(1); }

// Блок 1: требование https
const block1 = `  window.cordova ||
    window.electron ||
    "https:" == location.protocol ||
    exitParam(
      (event = "App for browser detected, should run in https protocol"),
    );`;
const block1New = `  window.cordova ||
    window.electron ||
    "https:" == location.protocol ||
    "localhost" == location.hostname ||
    "127.0.0.1" == location.hostname ||
    "${HOST_IP}" == location.hostname ||
    exitParam(
      (event = "App for browser detected, should run in https protocol"),
    );`;
if (!code.includes(block1)) { console.error('блок1 не найден'); process.exit(1); }
code = code.replace(block1, block1New);
console.log('блок1 заменён');

// Блок 2: требование hostname (только для https-режима; для локальных хостов пропускаем)
const block2 = `  window.cordova ||
    window.electron ||
    "https:" != location.protocol ||
    btoa(location.hostname) == paramValue ||
    exitParam(
      (event =
        "App for browser detected, should run only in " +
        btoa(paramValue) +
        " hostname"),
    );`;
const block2New = `  window.cordova ||
    window.electron ||
    "https:" != location.protocol ||
    "localhost" == location.hostname ||
    "127.0.0.1" == location.hostname ||
    "${HOST_IP}" == location.hostname ||
    btoa(location.hostname) == paramValue ||
    exitParam(
      (event =
        "App for browser detected, should run only in " +
        btoa(paramValue) +
        " hostname"),
    );`;
if (!code.includes(block2)) { console.error('блок2 не найден'); process.exit(1); }
code = code.replace(block2, block2New);
console.log('блок2 заменён');

fs.writeFileSync(DST, code);
console.log('движок записан:', DST, code.length, 'байт');

// 3) HTML: удалить cordova/SocialSharing, подключить локальный движок + зонд
let html = fs.readFileSync(HTML_SRC, 'utf8');
html = html.replace("<script src='cordova.js'></script>", '');
html = html.replace("<script src='js/libs/SocialSharing.js'></script>", '');
html = html.replace('js/script.min.js', 'js/deobf-engine.js');
html += `<script>
setTimeout(function(){
  try {
    var q=function(s){ var e=document.querySelector(s); return e ? (e.textContent||'').trim().slice(0,60) : null; };
    var s={ title: q('#home #box-title .txt'), version: q('#box-version .txt'), bodyClass: document.body.className, homeClass: (document.querySelector('#home')||{}).className || '', hasCanvas: !!document.querySelector('#cnv-stage'), anyText: q('#home') };
    var d=document.createElement('div'); d.id='__state'; d.textContent=JSON.stringify(s); document.body.appendChild(d);
  } catch(e){ var d=document.createElement('div'); d.id='__state'; d.textContent='PROBE_ERR:'+e.message; document.body.appendChild(d); }
}, 12000);
</script>`;
fs.writeFileSync(HTML_DST, html);
console.log('HTML записан:', HTML_DST, html.length, 'байт');
