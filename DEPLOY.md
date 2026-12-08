# Гайд по запуску приложения и бэкенда

Этот документ объясняет, как запустить деобфусцированную Incredibox с локальным
API-бэкендом: локально, на своём сервере (systemd / PM2 / Docker), и как
выставить наружу через обратный прокси с HTTPS.

---

## 1. Состав приложения

| Компонент | Что это | Откуда |
|---|---|---|
| `incredibox-engine.js` | деобфусцированный игровой движок | этот репозиторий |
| `backend/backend.js` | единый сервер: статика + API `ph4/api.php` + `js/apps.js` | этот репозиторий |
| `assets/www/` | HTML/CSS/картинки/анимации/звуки игры | извлечь из APK (см. §2) |
| `backend/build-local.js/sh` | пересборка движка под ваш адрес | этот репозиторий |

## 2. Требования

- **Node.js ≥ 18** (проверено на 18.19)
- **git**, **unzip** (для извлечения статики)
- Для пересборки APK (необязательно): JDK 17 + `keytool`/`jarsigner`

## 3. Получение файлов

```bash
# 3.1. клонировать репозиторий
git clone https://github.com/ded648238/incredibox-deobfuscated.git
cd incredibox-deobfuscated

# 3.2. получить статику assets/www из APK (если её нет в репо)
unzip -q incredibox-deobfuscated.apk "assets/www/*" -d apk_extract
mv apk_extract/assets/www ./assets
```

> Если в репо уже есть `assets/` — шаг 3.2 пропускаем.

## 4. Быстрый старт (локально)

```bash
# 4.1. собрать движок под адрес сервера (по умолчанию 176.53.37.240)
HOST_IP=127.0.0.1 bash backend/build-local.sh

# 4.2. запустить сервер (HTTP 8090 + HTTPS 8443)
bash backend/run-backend.sh

# 4.3. открыть в браузере:
#      http://127.0.0.1:8090/app-deobf-browser.html?afs=1&v=1
```

Проверка API:

```bash
curl "http://127.0.0.1:8090/ph4/api.php?q=live"
# → {"state":"success","total":...,"mixlist":[...]}
```

## 5. Деплой на свой сервер

### 5.1. (Рекомендуется) Как systemd-сервис

Создать `/etc/systemd/system/incredibox.service`:

```ini
[Unit]
Description=Incredibox local backend
After=network.target

[Service]
Type=simple
WorkingDirectory=/opt/incredibox
ExecStart=/usr/bin/node /opt/incredibox/backend/backend.js
Restart=always
RestartSec=3
Environment=NODE_ENV=production
# При необходимости задать адрес (используется сборкой движка):
# Environment=HOST_IP=192.0.2.10
User=www-data
Group=www-data

[Install]
WantedBy=multi-user.target
```

Установка и запуск:

```bash
sudo cp /opt/incredibox/deploy/incredibox.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now incredibox
sudo systemctl status incredibox
```

### 5.2. Через PM2 (альтернатива)

```bash
npm i -g pm2
pm2 start backend/backend.js --name incredibox
pm2 save
pm2 startup
```

### 5.3. Через Docker

Краткий `Dockerfile` (в корне проекта):

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
ENV HOST_IP=0.0.0.0
EXPOSE 8090 8443
CMD ["node", "backend/backend.js"]
```

```bash
docker build -t incredibox-backend .
docker run -d -p 8090:8090 -p 8443:8443 --name incredibox incredibox-backend
```

## 6. Публикация наружу

### 6.1. Порт

Сервер слушает `0.0.0.0:8090` (HTTP) и `8443` (HTTPS с самоподписанным
сертификатом). Для внешнего доступа пробросьте порт 8090 на вашем хостинге/NAT.

### 6.2. Рекомендуемый вариант: обратный прокси + HTTPS (Let's Encrypt)

Пример `nginx` для домена `game.example.com`:

```nginx
server {
    listen 80;
    server_name game.example.com;
    location / {
        proxy_pass http://127.0.0.1:8090;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Затем получить сертификат:

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d game.example.com
```

> Важно: если движок собран с `baseUrl=http://<ваш-адрес>:8090/`, а вы отдаёте
> через прокси по HTTPS, пересоберите движок с новым адресом:
> `HOST_IP=game.example.com bash backend/build-local.sh` — но учтите, что движок
> в браузерном режиме требует https + точного hostname (см. validateEnvironment).
> Локальный запуск на сервере использует http://localhost/<IP>.

### 6.3. Файрвол

```bash
sudo ufw allow 8090/tcp
# и/или 80/443, если используется nginx
```

## 7. Параметры URL (важно)

- `?afs=1` — включает app-режим (иначе движок считает страницу браузерной)
- `?v=1` — выбирает версию конфига `v1`

Пример:

```
http://<server>:8090/app-deobf-browser.html?afs=1&v=1
```

## 8. Частые проблемы

| Симптом | Причина | Решение |
|---|---|---|
| Пустой главный экран | нет `?afs=1&v=1` | добавить параметры |
| `App for browser detected…` | `baseUrl`/hostname не совпадает | пересобрать с `HOST_IP` |
| Нет ответа /ph4/api.php | сервер не запущен или порт закрыт | `systemctl status incredibox`, `ufw allow 8090` |
| Статика 404 | `assets/www` отсутствует рядом с `backend` | извлечь из APK (см. §3) |
| HTTPS-сертификат недоверенный | самоподписанный | использовать nginx+certbot |

## 9. Безопасность и лицензия

- Не включайте приватные токены/ключи в публичный репозиторий.
- Проект исследовательский: продукт принадлежит So Far So Good; не
  распространяйте пересобранные бинарники без прав.
