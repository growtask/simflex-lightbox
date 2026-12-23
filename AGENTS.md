# simflex/lightbox — правила для агентов

Лайтбокс для сайтов и Simflex CMS: статика в `dist/` (`lightbox.js`, `lightbox.css`, без сборки и зависимостей),
крошечный PHP-класс `src/Lightbox.php` с путями к ним. В Simflex пакет входит в `simflex/core`.

- Правки — в `dist/`; не добавляй в `dist/` ничего, кроме `.js` и `.css` (пакет публикуется целиком).
- Публичный интерфейс (`window.Lightbox`, опции, `data-*`, переменные `--lb-*`) описан в README: меняй вместе с ним и с `CHANGELOG.md`.
- Не добавляй пояснительные комментарии и docblock в код.
- Не добавляй в коммиты `Co-Authored-By` и упоминания Claude.
- Проверка: `demo/index.html` в браузере, `vendor/bin/phpunit`.
