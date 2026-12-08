#!/bin/bash
# Пересборка локальной версии движка.
# Использование: HOST_IP=176.53.37.240 bash build-local.sh
set -e
cd "$(dirname "$0")"
HOST_IP="${HOST_IP:-176.53.37.240}" node build-local.js
echo "Готово: js/deobf-engine.js + app-deobf-browser.html обновлены (baseUrl=http://${HOST_IP}:8090/)."
