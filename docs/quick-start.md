# Быстрый старт

## 1. Подключите файлы

В Simflex CMS ничего подключать не нужно: лайтбокс входит в ядро (см. [Simflex CMS](simflex.md)).

На любом другом сайте:

```bash
composer require simflex/lightbox
```

Скопируйте папку `dist/` пакета (в ней два файла: `lightbox.js` и `lightbox.css`) туда, откуда сайт отдаёт статику, и подключите:

```html
<link rel="stylesheet" href="/assets/lightbox/slider.css">
<link rel="stylesheet" href="/assets/lightbox/lightbox.css">
<script src="/assets/lightbox/slider.js" defer></script>
<script src="/assets/lightbox/lightbox.js" defer></script>
```

Без composer просто скачайте эти два файла.

## 2. Сделайте ссылку на фото

```html
<a href="/img/photo-big.jpg" data-lightbox>
    <img src="/img/photo-small.jpg" alt="Описание">
</a>
```

Ссылка ведёт на большое фото, внутри — маленькая картинка. Атрибут `data-lightbox` говорит, что ссылку надо открыть в окне.

## 3. Включите лайтбокс

```html
<script>
    Lightbox.bind('[data-lightbox]');
</script>
```

Готово: по клику на картинку открывается окно. Закрыть можно крестиком, клавишей Esc, нажатием на тёмный фон, свайпом вниз или кнопкой «Назад» в браузере.

## 4. Соберите галерею

Дайте нескольким ссылкам одно имя в `data-lightbox` — они будут листаться вместе:

```html
<a href="/img/1.jpg" data-lightbox="kitchen"><img src="/img/1-small.jpg" alt=""></a>
<a href="/img/2.jpg" data-lightbox="kitchen"><img src="/img/2-small.jpg" alt=""></a>
<a href="/img/3.jpg" data-lightbox="kitchen"><img src="/img/3-small.jpg" alt=""></a>
```

Внизу окна появятся миниатюры, сверху — счётчик «2 / 3», по бокам — стрелки.

## Дальше

- Подписи, видео и YouTube — [Фото, видео и галереи](gallery.md).
- Убрать кнопку «Скачать» — [Кнопки на панели](buttons.md).
- Покрасить в цвета сайта — [Внешний вид](styling.md).
