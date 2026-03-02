#!/bin/bash
set -e

cd /usr/src/app

if [ -f composer.json ]; then
  composer install --no-interaction --prefer-dist
fi

exec php artisan serve --host=0.0.0.0 --port=8000 || exec sleep infinity
