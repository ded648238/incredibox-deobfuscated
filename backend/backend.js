/**
 * Локальный бэкенд для Incredibox RUS (Wildroid, id_port=1754).
 * Один сервер: статика (assets/www) + API (ph4/api.php) + конфиг версии (js/apps.js).
 * Порт: HTTP 8090, HTTPS 8443 (для браузерного режима движка).
 *
 * Поддержка эндпоинтов движка:
 *   GET  /ph4/api.php?q=live | top | mix-search | mix-stat | mix-restore | modio
 *   POST /ph4/api.php?q=mix-save | delete-mix | mix-save-stat | mail
 *   GET  /js/apps.js          -> конфиг версии (app.js)
 *   GET  /mix/{id}, /mod/share/{slug} -> страницы-заглушки для share
 */
const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

const ROOT = '/tmp/opencode/www_full/assets/www';
const HTTP_PORT = 8090;
const HTTPS_PORT = 8443;
const HOST = '0.0.0.0';

// ---------- хранилище состояния (в памяти) ----------
const db = {
  mixes: new Map(),   // id -> mix
  nextId: 1000,
  votes: new Map(),   // key "mixId:row" -> count
  guid: '00000000-0000-4000-8000-000000000001',
};

function genId() { return db.nextId++; }

// ---------- генерация пула миксов ----------
const COUNTRIES = ['FR', 'US', 'GB', 'DE', 'JP', 'BR', 'RU', 'CA', 'IT', 'ES'];
const DJ_NAMES = [
  'DJ Polo', 'BeatMaster', 'Kosh', 'Nana', 'Tromp', 'Solo', 'Picto', 'MixMush',
  'Aoun', 'Siffle', 'Clav', 'Pouin', 'Tung', 'BassKid', 'Echo', 'Groove',
];
const TITLES = [
  'Incredibeat', 'Neon Funk', 'Cosmic Loop', 'Midnight Pulse', 'Sunset Rhythm',
  'Digital Soul', 'Bass Odyssey', 'Chill Anatomy', 'Arctic Beats', 'Retro Wave',
  'Mellow Drop', 'Wild Mission', 'Lo-Fi Sky', 'City Lights', 'Electric Rain',
  'Golden Hour',
];
const DATES = [
  '2026-11-18', '2026-11-02', '2026-10-21', '2026-10-05', '2026-09-27',
  '2026-09-12', '2026-08-30', '2026-08-14', '2026-07-25', '2026-07-08',
  '2026-06-19', '2026-06-03', '2026-05-22', '2026-05-10', '2026-04-28',
  '2026-04-15',
];

function makeMix(i) {
  const id = 100 + i;
  const link = 'mix-' + id;
  const m = {
    id,
    link,
    title: TITLES[i % TITLES.length],
    name: DJ_NAMES[i % DJ_NAMES.length],
    country: COUNTRIES[i % COUNTRIES.length],
    nblike: Math.floor(Math.random() * 5000),
    nbview: Math.floor(Math.random() * 90000),
    private: i % 4 === 0 ? '1' : '0',
    datedb: DATES[i % DATES.length],
    online: true,
    mymix: false,
    synced: true,
  };
  return m;
}
const MIX_POOL = Array.from({ length: 16 }, (_, i) => makeMix(i));

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

// ---------- utils ----------
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg',
  '.webm': 'video/webm',
  '.mp4': 'video/mp4',
  '.wav': 'audio/wav',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.ico': 'image/x-icon',
};

function queryObj(url) {
  const q = new URL(url, 'http://localhost').searchParams;
  const out = {};
  for (const [k, v] of q.entries()) out[k] = v;
  return out;
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (c) => { data += c; if (data.length > 10e6) req.destroy(); });
    req.on('end', () => resolve(data));
    req.on('error', reject);
  });
}

// ---------- API: mock-ответы ----------
async function handleApi(q, bodyRaw) {
  const qName = q.q;
  let body = {};
  if (bodyRaw) {
    try { body = JSON.parse(bodyRaw); } catch { body = Object.fromEntries(new URLSearchParams(bodyRaw)); }
  }

  switch (qName) {
    case 'live': {
      const list = shuffle(MIX_POOL).slice(0, 8).map((m) => ({ ...m }));
      return {
        state: 'success',
        total: 123456 + Math.floor(Math.random() * 5000),
        created: todayStr(),
        mixlist: list,
      };
    }

    case 'top': {
      const list = (n) => shuffle(MIX_POOL).slice(0, Math.min(n, 10)).map((m) => ({ ...m }));
      return {
        state: 'success',
        listDay: list(5),
        listWeek: list(8),
        listMonth: list(10),
        listYear: list(10),
      };
    }

    case 'mix-search': {
      const term = String(body.search || body.q || '').toLowerCase();
      const mixes = MIX_POOL.filter((m) =>
        !term || m.name.toLowerCase().includes(term) || m.title.toLowerCase().includes(term),
      ).slice(0, 12).map((m) => ({ ...m }));
      return { state: 'success', now: todayStr(), mixlist: mixes };
    }

    case 'mix-stat': {
      const ids = Array.isArray(body.mixids) ? body.mixids : [];
      const list = MIX_POOL
        .filter((m) => ids.length === 0 || ids.includes(String(m.id)) || ids.includes(m.id))
        .map((m) => ({ id: m.id, link: m.link, nbview: m.nbview, nblike: m.nblike }));
      return { state: 'success', list };
    }

    case 'mix-restore': {
      const saved = [...db.mixes.values()].map((m) => ({ ...m, synced: true, online: true, mymix: true }));
      return {
        state: 'success',
        mixlist: saved,
        uuidlist: [db.guid.toUpperCase()],
      };
    }

    case 'mix-save': {
      const mix = body.mix || {};
      const id = parseInt(mix.id, 10) || genId();
      const link = mix.link || 'mix-' + id;
      const saved = { ...mix, id, link, online: true, mymix: true, synced: true };
      db.mixes.set(id, saved);
      return { state: 'success', mix: { ...saved } };
    }

    case 'delete-mix': {
      const id = parseInt(body.mixid, 10);
      db.mixes.delete(id);
      return { state: 'success' };
    }

    case 'mix-save-stat': {
      const row = body.row;
      const id = parseInt(body.mixid, 10);
      const key = id + ':' + row;
      const count = (db.votes.get(key) || 0);
      let info = 'view ok';
      if (row === 'nbunlike') {
        info = 'unlike ok';
        db.votes.set(key, Math.max(0, count - 1));
      } else if (row === 'nblike') {
        if (count > 0) info = 'already liked';
        else { info = 'like ok'; db.votes.set(key, count + 1); }
      } else if (row === 'view') {
        info = 'view ok';
      }
      return { state: 'success', info, row };
    }

    case 'modio': {
      const mods = Array.from({ length: 8 }, (_, i) => ({
        id: 'mod-' + (i + 1),
        name: ['Future Bass Pack', 'Chill Vibes', 'Drum Machine', 'Velvet Synth', 'Trap Kit', 'Lo-Fi Soul', 'Retro Arcade', 'Ambient Waves'][i],
        modfile: { date_added: '2026-0' + ((i % 9) + 1) + '-15' },
        submitted_by: { username: ['Melodics', 'BeatForge', 'SoundPilot', 'RhythmLab', 'PulseCraft', 'EchoDeck', 'VibeMonk', 'WaveSmith'][i] },
      }));
      return { state: 'success', modslist: { data: mods } };
    }

    case 'mail': {
      // просто фиксируем факт отправки
      console.log('[mail] form submit:', JSON.stringify(body).slice(0, 200));
      return { state: 'success' };
    }

    default: {
      return { state: 'error', info: 'unknown q=' + qName };
    }
  }
}

// ---------- apps.js: конфиг версии ----------
function appJsContent() {
  const colors = ['#414141', '#8A8A8A', '#C9C9C9', '#F4F4F4', '#E9E9E9', '#2E2E2E'];
  const animearray = [
    { name: 'default', src: 'anim/0_polo.png', width: 1920, height: 1080 },
  ];
  const bonusarray = [
    { name: 'bonus1', src: 'bonus/1', code: '0,1,2', loop: 1 },
  ];
  const app = {
    name: '1.0.0',
    version: '1.0.0',
    release: 1,
    folder: 'asset-v1/',
    colors,
    col0: colors[0], col1: colors[1], col2: colors[2],
    col3: colors[3], col4: colors[4], colBck: colors[5],
    looptime: 4200,
    recminloop: 5,
    recmaxloop: 43,
    recmintime: 4200,
    totalframe: 82,
    maxLoop: 43,
    nbLoop: 43,
    format: ['mp3', 'ogg'],
    bonusloopA: true,
    bonusendloopA: false,
    animearray,
    bonusarray,
    credit: { crewname: 'So Far So Good', process: ['Code', 'Design', 'Music'] },
    custom: { snowing: false },
  };
  return 'var app = function() { return ' + JSON.stringify(app) + '; };\nversions.v1 = ' + JSON.stringify(app) + ';\n';
}

// ---------- статика ----------
function sendFile(res, filePath) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found: ' + filePath);
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Access-Control-Allow-Origin': '*',
    });
    res.end(data);
  });
}

function sharePage(title) {
  return '<!DOCTYPE html><html><head><meta charset="utf-8"><title>Incredibox</title></head>' +
    '<body style="background:#000;color:#fff;font-family:sans-serif;text-align:center;padding-top:20vh">' +
    '<h1>' + title + '</h1><p>This is a local mock page.</p></body></html>';
}

// ---------- request handler ----------
async function handler(req, res) {
  const u = new URL(req.url, 'http://localhost');
  const p = u.pathname;
  const method = req.method;

  // CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (method === 'OPTIONS') { res.writeHead(204); res.end(); return; }

  // API
  if (p === '/ph4/api.php' || p === '/ph4/api.php/') {
    console.log('[api]', method, req.url.slice(0, 160));
    let bodyRaw = '';
    if (method === 'POST') {
      bodyRaw = await readBody(req);
      console.log('[api] body:', JSON.stringify(bodyRaw).slice(0, 300));
    }
    try {
      const q = queryObj(req.url);
      const data = await handleApi(q, bodyRaw);
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify(data));
    } catch (e) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ state: 'error', info: String(e && e.message) }));
    }
    return;
  }

  // лог остальных запросов (ассеты и т.п.)
  console.log('[http]', method, p.slice(0, 140));

  // js/apps.js -> конфиг версии
  if (p === '/js/apps.js' || p === '/js/app.js') {
    res.writeHead(200, { 'Content-Type': 'application/javascript; charset=utf-8' });
    res.end(appJsContent());
    return;
  }

  // share-страницы
  if (/^\/mix\/[\w-]+$/.test(p) || /^\/mod\/share\/[\w-]+$/.test(p)) {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(sharePage('Incredibox — ' + decodeURIComponent(p)));
    return;
  }

  // корень
  if (p === '/') {
    sendFile(res, path.join(ROOT, 'app-deobf-browser.html'));
    return;
  }

  // статика
  const safe = path.normalize(p).replace(/^(\.\.[\/\\])+/, '');
  sendFile(res, path.join(ROOT, safe));
}

// ---------- запуск ----------
const server = http.createServer(handler);
server.listen(HTTP_PORT, HOST, () => console.log('HTTP backend on http://127.0.0.1:' + HTTP_PORT));

if (fs.existsSync('/tmp/opencode/cert.pem') && fs.existsSync('/tmp/opencode/key.pem')) {
  const httpsServer = https.createServer(
    { key: fs.readFileSync('/tmp/opencode/key.pem'), cert: fs.readFileSync('/tmp/opencode/cert.pem') },
    handler,
  );
  httpsServer.listen(HTTPS_PORT, HOST, () => console.log('HTTPS backend on https://www.incredibox.com:' + HTTPS_PORT));
}

process.on('uncaughtException', (e) => console.error('uncaught:', e.message));
