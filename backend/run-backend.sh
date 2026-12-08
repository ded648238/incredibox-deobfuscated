#!/bin/bash
# Запуск локального бэкенда Incredibox как постоянного сервиса.
# HTTP 8090 (0.0.0.0) + HTTPS 8443. PID сохраняется в /tmp/opencode/backend.pid.
set -e
cd "$(dirname "$0")"

# остановить предыдущий экземпляр, если есть
if [ -f /tmp/opencode/backend.pid ]; then
  OLD_PID=$(cat /tmp/opencode/backend.pid 2>/dev/null || true)
  if [ -n "$OLD_PID" ] && kill -0 "$OLD_PID" 2>/dev/null; then
    kill "$OLD_PID" 2>/dev/null || true
    sleep 1
  fi
fi

setsid nohup node backend.js > /tmp/opencode/backend.log 2>&1 < /dev/null &
echo $! > /tmp/opencode/backend.pid
sleep 1.5
echo "Бэкенд запущен. PID=$(cat /tmp/opencode/backend.pid)"
echo "HTTP:  http://$(hostname -I | awk '{print $1}'):8090/app-deobf-browser.html?afs=1&v=1"
echo "HTTPS: https://www.incredibox.com:8443/app-deobf-browser.html?afs=1&v=1"
