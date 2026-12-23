# simflex/lightbox — правила для агентов

Лайтбокс для сайтов и Simflex CMS: статика в `dist/` (движок листания `slider.js`, `slider.css` и окно на нём `lightbox.js`, `lightbox.css`, без сборки и зависимостей),
крошечный PHP-класс `src/Lightbox.php` с путями к ним. В Simflex пакет входит в `simflex/core`.

- Правки — в `dist/`; не добавляй в `dist/` ничего, кроме `.js` и `.css` (пакет публикуется целиком).
- Публичный интерфейс (`window.Lightbox`, опции, `data-*`, переменные `--lb-*`) описан в README: меняй вместе с ним и с `CHANGELOG.md`.
- Параметры, методы, события и классы слайдера называются как в Swiper: сайты переходят без правки разметки. Отличия перечислены в `docs/slider.md`.
- Не добавляй пояснительные комментарии и docblock в код.
- Не добавляй в коммиты `Co-Authored-By` и упоминания Claude.
- Проверка: `demo/index.html` и `demo/slider.html` в браузере, `tests/browser/slider.html` и `tests/browser/lightbox.html` (через сервер, в консоли `await go()`), `vendor/bin/phpunit`.
