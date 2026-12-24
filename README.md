# simflex lightbox — слайдер и лайтбокс для сайтов и CMS

Слайдер для страниц (`SimflexSlider`, замена Swiper с тем же интерфейсом) и окно просмотра фото и видео на его основе. Без зависимостей и без сборки.
Цвета и скругления берутся из дизайн-системы сайта (`--lb-*` и токены Simflex), серверная часть — только пути к файлам (PHP 8.1+).

Слайдер описан отдельно: [docs/slider.md](docs/slider.md).

**Окно умеет:**
- фото, видео (свой плеер), YouTube / RuTube / VK / Vimeo, блоки со страницы (inline) и произвольный HTML;
- листание свайпом, стрелками и миниатюрами внизу; закрытие свайпом вниз, по Esc и по кнопке «Назад» в браузере;
- приближение двойным нажатием, двумя пальцами, колесом мыши и клавишами `+` / `−`; на телефоне кнопки скрываются, пока фото приближено;
- слайдшоу, полный экран, «Поделиться», «Скачать»;
- ссылку на конкретное фото (`#lb-группа-3`);
- раскрытие фото из миниатюры на странице;
- управление кнопками для всего сайта, группы, одного вызова и отдельного фото.

Подробная документация с примерами — в папке [docs](docs/README.md): [быстрый старт](docs/quick-start.md), [галереи и видео](docs/gallery.md), [плеер](docs/video.md), [жесты](docs/gestures.md), [кнопки](docs/buttons.md), [внешний вид](docs/styling.md), [управление из кода](docs/api.md), [Simflex CMS](docs/simflex.md), [вопросы и ответы](docs/faq.md). Ниже — краткий справочник.

## Установка

В Simflex CMS лайтбокс входит в ядро (`simflex/core`): ставить отдельно ничего не нужно.

В другом проекте:

```bash
composer require simflex/lightbox
```

Опубликуйте папку `dist/` пакета в корень веб-сервера (`vendor/` из браузера открываться не должен) и подключите файлы:

```php
use Simflex\Lightbox\Lightbox;

Lightbox::distPath();   // каталог со статикой: lightbox.js и lightbox.css
Lightbox::files();      // ['css' => 'lightbox.css', 'js' => 'lightbox.js']
Lightbox::sliderFiles(); // ['css' => 'slider.css', 'js' => 'slider.js']
```

```html
<link rel="stylesheet" href="/assets/lightbox/slider.css">
<link rel="stylesheet" href="/assets/lightbox/lightbox.css">
<script src="/assets/lightbox/slider.js" defer></script>
<script src="/assets/lightbox/lightbox.js" defer></script>
```

## Использование

Ссылки с одинаковым значением `data-lightbox` образуют группу:

```html
<a href="/img/1.webp" data-lightbox="gallery" data-caption="Подпись">
    <img src="/img/1-small.webp" alt="">
</a>
<a href="/img/2.webp" data-lightbox="gallery">...</a>
<a href="/video/demo.mp4" data-lightbox="gallery" data-type="video" data-poster="/img/poster.webp">...</a>
<a href="https://youtu.be/XXXXXXXXXXX" data-lightbox="gallery">...</a>
<a href="#form" data-lightbox="gallery">блок со страницы</a>
```

```js
Lightbox.bind('[data-lightbox]');                      // по клику на любую ссылку с атрибутом
Lightbox.bind('[data-lightbox]', { toolbar: { download: false } });   // с настройками
Lightbox.open([{ src: '/img/a.webp' }, { html: '<p>Любая разметка</p>' }], { startIndex: 1 });
Lightbox.close();
```

Атрибуты ссылки: `data-caption`, `data-type` (`image`, `video`, `iframe`, `inline`), `data-poster`, `data-thumb`, `data-alt`,
`data-srcset`, `data-sizes`. Тип определяется по адресу, если не указан.

## Кнопки на панели

Кнопки `zoom`, `slideshow`, `fullscreen`, `share`, `download` включаются и выключаются на четырёх уровнях. Нижний уровень может только
дополнительно скрыть кнопку:

```js
Lightbox.defaults.toolbar.download = false;                     // для всего сайта
Lightbox.bind('[data-lightbox]', { toolbar: { share: false } }); // для группы ссылок
Lightbox.open(items, { toolbar: { fullscreen: false } });        // для одного вызова
```

Для отдельного фото — атрибуты ссылки или поля элемента:

| Атрибут | Поле | Значение |
|---|---|---|
| `data-download` | `download` | `false` — скрыть «Скачать»; адрес — скачивать другой файл (например, оригинал) |
| `data-share` | `share` | `false` — скрыть «Поделиться» |
| `data-zoom` | `zoom` | `false` — отключить приближение; число — свой максимум |

Скрытая кнопка не защищает файл: адрес картинки всё равно виден в коде страницы.

## Настройки

| Опция | По умолчанию | Описание |
|---|---|---|
| `loop` | `true` | Листание по кругу (при трёх и более элементах) |
| `keyboard` | `true` | Управление с клавиатуры |
| `history` | `true` | Кнопка «Назад» закрывает окно |
| `hash` | `true` | Адрес вида `#lb-группа-номер` для группы с именем |
| `closeOnBackdrop` | `true` | Закрытие по клику на фон |
| `swipeToClose` | `true` | Закрытие свайпом вниз |
| `thumbs` | `true` | Миниатюры внизу |
| `zoom` / `zoomMax` | `true` / `4` | Приближение и его максимум |
| `zoomMin` | `1` | Минимум: меньше 1 — фото можно уменьшить |
| `zoomOriginal` | `false` | Приближать не больше настоящего размера фото |
| `zoomFollow` | `false` | Приближенное фото двигается за мышью |
| `slider` | `{}` | Параметры движка листания: `{ effect: 'fade' }`, `{ direction: 'vertical' }` и другие ([список](docs/slider.md)) |
| `morph` | `true` | Раскрытие фото из миниатюры страницы |
| `preload` | `2` | Сколько фото в каждую сторону загружать заранее (после того, как загрузится открытое) |
| `slideshowDelay` | `4000` | Пауза слайдшоу, мс |
| `size` | `null` | Размер кнопок: `s`, `m`, `l` |
| `startIndex` | `0` | С какого элемента открыть |
| `className` | `''` | Дополнительный класс окна |
| `toolbar` | все `true` | Кнопки панели |
| `video.autoplay` | `true` | Запускать видео при показе |
| `video.muted` | `false` | Всегда без звука |
| `video.autoplayMuted` | `false` | Запускать без звука и показать кнопку «Включить звук» |
| `video.customControls` | `true` | Свои элементы управления вместо браузерных |
| `video.remember` | `true` | Помнить место, где остановились |
| `l10n` | русский | Тексты интерфейса |
| `on` | `{}` | Обработчики событий |

Громкость видео запоминается в `localStorage` (`lb-video`).

## События

`open`, `change`, `load`, `error`, `beforeClose`, `close`, `zoom` — в настройках (`on: { change: e => ... }`),
через `instance.on()` или как DOM-события `lightbox:change` на окне. В `e` есть `index` и `item`.

Подключение метрики:

```js
Lightbox.bind('[data-lightbox]', { on: { open: () => ym(ID, 'reachGoal', 'photo_open') } });
```

## Оформление

Окно берёт токены дизайн-системы Simflex (`--color-main-gray-black`, `--radius-ui-medium` и другие), при их отсутствии — запасные цвета.
Переопределяйте в `:root` сайта:

| Переменная | Что задаёт |
|---|---|
| `--lb-z-index`, `--lb-backdrop`, `--lb-text`, `--lb-text-secondary` | слой, фон и цвет текста |
| `--lb-btn-size`, `--lb-btn-padding`, `--lb-btn-radius`, `--lb-close-radius` | размер и скругления кнопок |
| `--lb-btn-bg`, `--lb-btn-bg-hover`, `--lb-btn-bg-press`, `--lb-btn-icon`, `--lb-focus` | цвета кнопок и фокуса |
| `--lb-thumb-size`, `--lb-thumb-gap`, `--lb-thumb-radius`, `--lb-thumb-active` | миниатюры |
| `--lb-card-bg`, `--lb-card-text`, `--lb-card-radius` | карточка inline-блока |
| `--lb-video-accent`, `--lb-video-bar` | плеер: цвет полосы и подложка панели |
| `--lb-timer`, `--lb-loader-from`, `--lb-loader-to`, `--lb-media-radius` | слайдшоу, загрузка, скругление фото |
| `--lb-edge`, `--lb-gap`, `--lb-duration`, `--lb-ease` | отступы и анимация |

## Клавиатура

`←` `→` листают, `Esc` закрывает, `+` `−` приближают. На видео: `Пробел` или `K` — пауза, `M` — звук, `F` — полный экран,
`←` `→` на полосе перемотки — ±5 секунд.

## Разработка

Исходники — `dist/` (без сборки). Страницы для ручной проверки — `demo/index.html` и `demo/slider.html`, автоматические проверки — `tests/browser/` (в консоли страницы `await go()`);
для проверки перемотки видео нужен сервер с поддержкой `Range` (например, `npx http-server`).
Тесты PHP: `composer install && vendor/bin/phpunit`.
