# Слайдер SimflexSlider

Карусель для страниц. Параметры, методы, события, классы и CSS-переменные (`--swiper-*`) называются как в Swiper, поэтому готовая разметка и настройки подходят без изменений.

```html
<link rel="stylesheet" href="/assets/lightbox/slider.css">
<script src="/assets/lightbox/slider.js"></script>

<div class="swiper">
    <div class="swiper-wrapper">
        <div class="swiper-slide">1</div>
        <div class="swiper-slide">2</div>
    </div>
    <div class="swiper-pagination"></div>
    <button class="swiper-button-prev"></button>
    <button class="swiper-button-next"></button>
</div>
```

```js
const slider = new SimflexSlider('.swiper', {
    slidesPerView: 1,
    spaceBetween: 16,
    navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
    pagination: { el: '.swiper-pagination', clickable: true },
    breakpoints: { 768: { slidesPerView: 3 } },
    on: { slideChange: (s) => console.log(s.activeIndex) },
});
```

Если на странице нет Swiper, слайдер доступен и как `window.Swiper`. Модули встроены: подключать их через `modules` не нужно, свои плагины передаются туда же в формате Swiper.

## Модули

| Модуль | Параметр |
|---|---|
| Стрелки, точки (`bullets`, `fraction`, `progressbar`, `custom`, динамические), скроллбар | `navigation`, `pagination`, `scrollbar` |
| Автопрокрутка, `data-swiper-autoplay` у слайда | `autoplay` |
| Клавиатура, колесо мыши | `keyboard`, `mousewheel` |
| Свободная прокрутка с инерцией | `freeMode` |
| Сетка в несколько рядов | `grid` |
| Миниатюры, связь слайдеров | `thumbs`, `controller` |
| Приближение | `zoom` |
| Эффекты `fade`, `cube`, `flip`, `coverflow`, `cards`, `creative` | `effect` и `fadeEffect`, `cubeEffect`… |
| Параллакс (`data-swiper-parallax`) | `parallax` |
| Виртуальные слайды | `virtual` |
| Адрес страницы | `hashNavigation`, `history` |
| Доступность (тексты на русском) | `a11y` |

Слайды добавляются и удаляются методами `appendSlide`, `prependSlide`, `addSlide`, `removeSlide`, `removeAllSlides`.

## Наши дополнения

- `jumpOver: true` — переход к далёкому слайду одним шагом, без прокрутки всех промежуточных.
- `zoom.wheel: true` — приближение колесом мыши.
- `loop` не переставляет слайды в DOM: видео и `iframe` не перезагружаются, хватает двух слайдов, `activeIndex` всегда равен `realIndex`.
- `slidesPerGroupAuto` листает ровно на экран, точек столько же, сколько экранов.

## Отличия от Swiper

- Веб-компонентов `<swiper-container>` и обёрток для React и Vue нет.
- `loopAdditionalSlides`, `loopPreventsSliding`, `maxBackfaceHiddenSlides`, `userAgent` принимаются, но ничего не меняют.
- В `loop` не бывает начала и конца: `isBeginning` и `isEnd` всегда `false`.
- `cssMode` не работает вместе с `loop`.
- Анимацию считает скрипт, поэтому событие `setTranslate` приходит на каждый кадр.
