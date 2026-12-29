#!/bin/sh
# Копирует свежую сборку поверх /opt/ghostpot и ничего там не удаляет.
# Файлы, которые уже лежат на сервере (музыка, кадры, видео), остаются,
# даже если их больше нет в репозитории.
set -eu
cd /opt/ghostpot-new
git pull --ff-only
cd .output
find public -type f ! -path 'public/feeds/videos.json' -exec cp -a --parents {} /opt/ghostpot \;
find server -type f -exec cp -a --parents {} /opt/ghostpot \;
systemctl restart ghostpot
git -C /opt/ghostpot-new log -1 --oneline
