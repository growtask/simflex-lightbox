# Управление из кода

Скрипт создаёт один глобальный объект `Lightbox`.

## Привязать к ссылкам

```js
Lightbox.bind('[data-lightbox]');
Lightbox.bind('[data-lightbox]', { loop: false, thumbs: false });
Lightbox.unbind('[data-lightbox]');
```

`bind` ждёт клик по любой ссылке, подходящей под селектор (даже добавленной на страницу позже), и открывает окно. Настройки — вторым аргументом, все они описаны в [README](../README.md#настройки). Ссылки с зажатым Ctrl, Shift или Cmd открываются как обычно — в новой вкладке.

Если у ссылок нет атрибута `data-lightbox`, укажите имя нужного атрибута через `groupAttr`:

```js
Lightbox.bind('.js-photo', { groupAttr: 'data-gallery' });
```

## Открыть из кода

```js
Lightbox.open([
    { src: '/img/1.jpg', caption: 'Кухня', alt: 'Вид с порога' },
    { src: '/video/tour.mp4', type: 'video', poster: '/img/tour.jpg' },
    { src: 'https://youtu.be/XXXXXXXXXXX' },
    { html: '<h3>Любая разметка</h3><p>Текст</p>' },
    { src: '#feedback-form' }
], { startIndex: 1 });
```

Элементом может быть строка (адрес), объект или сама ссылка (`document.querySelector('a')`).

Поля объекта: `src`, `type`, `caption`, `alt`, `poster`, `thumb`, `srcset`, `sizes`, `html`, `el` (элемент страницы, из которого раскрывать фото), а также `download`, `share`, `zoom` — см. [Кнопки на панели](buttons.md).

## Закрыть и получить окно

```js
Lightbox.close();
const box = Lightbox.getInstance();
```

`getInstance()` возвращает открытое окно или `null`.

## Методы окна

`Lightbox.open()` возвращает окно, у которого можно вызывать:

| Метод | Что делает |
|---|---|
| `next()`, `prev()` | Следующее и предыдущее |
| `goTo(номер)` | Перейти к элементу (с нуля) |
| `close()` | Закрыть |
| `zoomBy(2)`, `toggleZoom()`, `resetZoom(true)` | Приближение: во сколько раз, переключить, сбросить |
| `startSlideshow()`, `stopSlideshow()` | Слайдшоу |
| `toggleFullscreen()` | Полный экран |
| `share()` | Поделиться |
| `on(событие, функция)`, `off(событие, функция)` | Подписка на события |

Свойства: `index` (номер открытого), `count`, `items`.

## События

Передать можно в настройках (`on`) или через `box.on()`:

```js
Lightbox.bind('[data-lightbox]', {
    on: {
        change: (e) => console.log('Открыто фото', e.index + 1, e.item.src),
        close: () => console.log('Окно закрыто')
    }
});
```

| Событие | Когда | Что в `e` кроме `index` и `item` |
|---|---|---|
| `open` | окно открылось | |
| `change` | перешли к другому элементу | `prevIndex`, `direction` (1 вперёд, -1 назад) |
| `load` | элемент загрузился | `slide` |
| `error` | элемент не загрузился | `slide` |
| `zoom` | изменилось приближение | `scale` |
| `beforeClose` | окно начинает закрываться | |
| `close` | окно закрыто | |

Те же события приходят на DOM как `lightbox:open`, `lightbox:change` и так далее; данные в `e.detail`:

```js
document.addEventListener('lightbox:change', (e) => console.log(e.detail.index));
```

## Яндекс.Метрика

Цели на открытие и просмотр:

```js
Lightbox.bind('[data-lightbox]', {
    on: {
        open: () => ym(12345678, 'reachGoal', 'photo_open'),
        change: () => ym(12345678, 'reachGoal', 'photo_next'),
        zoom: (e) => e.scale > 1 && ym(12345678, 'reachGoal', 'photo_zoom')
    }
});
```

Номер счётчика и названия целей замените своими.

## Если галерея в слайдере (Swiper и подобных)

Дубликаты слайдов, которые слайдер создаёт для бесконечной прокрутки, лайтбокс пропускает сам. Чтобы вручную исключить ссылку из группы, добавьте ей `data-lightbox-ignore`.

Когда слайдер сам обрабатывает клики и ссылок нет, откройте окно из его обработчика:

```js
swiper.on('click', () => {
    Lightbox.open(images, { startIndex: swiper.activeIndex, on: { change: (e) => swiper.slideTo(e.index, 0) } });
});
```

`images` — массив объектов; чтобы фото раскрывалось из слайда, добавьте каждому `el: картинка`.
