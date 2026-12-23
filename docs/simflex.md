# Simflex CMS

В Simflex лайтбокс входит в ядро (`simflex/core`), поэтому на сайте на Simflex ничего ставить не нужно.

## Что подключено само

- Галерея первого экрана (`HeroGallery`) открывает фото в окне просмотра сама.
- Любая ссылка с `data-lightbox` или `data-fancybox` открывается в окне, если на странице вызван `Lightbox::use()` (компоненты с фото делают это сами).

## Подключение на своей странице

В шаблоне страницы (PHP):

```php
use Simflex\Core\Layout\Lightbox;

Lightbox::use();
```

После этого ссылки с `data-lightbox` работают, дополнительный скрипт не нужен. Вызывайте до вывода `<head>`: стили и скрипты собираются при отрисовке компонентов, как у остальных компонентов Simflex.

## Поля в админке для фото

Чтобы редактор сайта сам решал, какому фото можно скачать оригинал, а какому нет, используйте готовые колонки таблицы фото.

Объявление поля шаблона страницы (`provider/templates.php`):

```php
use Simflex\Core\Admin\Fields\FieldTable;
use Simflex\Core\Admin\Table\FieldDefinition;
use Simflex\Core\Layout\Lightbox;

new FieldDefinition(
    name: 'gallery',
    class: FieldTable::class,
    label: 'Фотографии',
    params: ['struct' => FieldTable::makeValue([], Lightbox::struct())],
),
```

В админке у таблицы появятся колонки: «Фото», «Описание фото», «Кнопка «Скачать»», «Файл для скачивания», «Кнопка «Поделиться»», «Приближение». Выбор «Запретить» выключает кнопку или приближение именно у этого фото; в «Файл для скачивания» можно загрузить оригинал, и кнопка «Скачать» будет отдавать его вместо самого фото.

Вывод (`tpl`-файл страницы):

```php
use Simflex\Core\Layout\Lightbox;

Lightbox::use();

foreach ($content->getTable('gallery') as $row):
    $attrs = ['data-lightbox' => 'gallery', 'href' => $row['image']] + Lightbox::attributes($row);
    ?>
    <a <?= buildAttrs($attrs) ?>>
        <img src="<?= htmlspecialchars($row['image']) ?>" alt="<?= htmlspecialchars($row['alt'] ?? '') ?>">
    </a>
<?php endforeach; ?>
```

`Lightbox::attributes($row)` превращает выбранное в админке в атрибуты `data-download`, `data-share`, `data-zoom`.

## Свои цвета

Переопределите переменные в стилях сайта, например в `public/assets/default/css/site.css`:

```css
:root {
    --lb-btn-bg: var(--color-main-gray-black);
    --lb-btn-bg-hover: var(--color-main-gray-dark);
    --lb-video-accent: var(--color-main-color1-main);
}
```

Подробнее — [Внешний вид](styling.md).

## Настройки для всего сайта

В скрипте сайта (подключается после ядра):

```js
Lightbox.defaults.toolbar.download = false;
Lightbox.defaults.slideshowDelay = 6000;
```

## Версии

Библиотека приходит вместе с ядром. Обновление: `composer update simflex/core simflex/lightbox`. Что изменилось — в `CHANGELOG.md` пакета и ядра.
