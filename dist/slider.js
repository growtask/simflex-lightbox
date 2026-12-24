(function (global) {
    'use strict';

    const VERSION = '2.0.0';

    const DEFAULTS = {
        init: true,
        enabled: true,
        direction: 'horizontal',
        initialSlide: 0,
        speed: 300,
        effect: 'slide',
        width: null,
        height: null,
        slidesPerView: 1,
        slidesPerGroup: 1,
        slidesPerGroupAuto: false,
        slidesPerGroupSkip: 0,
        spaceBetween: 0,
        slidesOffsetBefore: 0,
        slidesOffsetAfter: 0,
        centeredSlides: false,
        centeredSlidesBounds: false,
        centerInsufficientSlides: false,
        snapToSlideEdge: false,
        autoHeight: false,
        roundLengths: false,
        setWrapperSize: false,
        breakpoints: undefined,
        breakpointsBase: 'window',
        cssMode: false,
        virtualTranslate: false,
        loop: false,
        loopAddBlankSlides: true,
        loopAdditionalSlides: 0,
        loopPreventsSliding: true,
        rewind: false,
        jumpOver: false,
        watchOverflow: true,
        runCallbacksOnInit: true,
        normalizeSlideIndex: true,
        oneWayMovement: false,
        maxBackfaceHiddenSlides: 10,
        resistance: true,
        resistanceRatio: 0.85,
        watchSlidesProgress: false,
        lazyPreload: true,
        lazyPreloadPrevNext: 0,
        lazyPreloaderClass: 'swiper-lazy-preloader',
        url: null,
        userAgent: null,
        allowTouchMove: true,
        allowSlideNext: true,
        allowSlidePrev: true,
        touchRatio: 1,
        touchAngle: 45,
        threshold: 5,
        touchEventsTarget: 'wrapper',
        touchMoveStopPropagation: false,
        touchStartPreventDefault: true,
        touchStartForcePreventDefault: false,
        touchReleaseOnEdges: false,
        simulateTouch: true,
        followFinger: true,
        longSwipes: true,
        longSwipesRatio: 0.5,
        longSwipesMs: 300,
        shortSwipes: true,
        grabCursor: false,
        preventClicks: true,
        preventClicksPropagation: true,
        preventInteractionOnTransition: false,
        slideToClickedSlide: false,
        passiveListeners: true,
        nested: false,
        swipeHandler: null,
        noSwiping: true,
        noSwipingClass: 'swiper-no-swiping',
        noSwipingSelector: '',
        focusableElements: 'input, select, option, textarea, button, video, label',
        edgeSwipeDetection: false,
        edgeSwipeThreshold: 20,
        updateOnWindowResize: true,
        resizeObserver: true,
        observer: false,
        observeParents: false,
        observeSlideChildren: false,
        createElements: false,
        uniqueNavElements: true,
        containerModifierClass: 'swiper-',
        wrapperClass: 'swiper-wrapper',
        slideClass: 'swiper-slide',
        slideActiveClass: 'swiper-slide-active',
        slideNextClass: 'swiper-slide-next',
        slidePrevClass: 'swiper-slide-prev',
        slideVisibleClass: 'swiper-slide-visible',
        slideFullyVisibleClass: 'swiper-slide-fully-visible',
        slideBlankClass: 'swiper-slide-blank',
        modules: [],
        on: {},
        onAny: undefined,
        grid: { rows: 1, fill: 'column' },
        fadeEffect: { crossFade: false, mode: 'default' },
        coverflowEffect: { rotate: 50, stretch: 0, depth: 100, scale: 1, modifier: 1, slideShadows: true },
        flipEffect: { slideShadows: true, limitRotation: true },
        cubeEffect: { slideShadows: true, shadow: true, shadowOffset: 20, shadowScale: 0.94 },
        cardsEffect: { slideShadows: true, rotate: true, perSlideRotate: 2, perSlideOffset: 8 },
        creativeEffect: {
            limitProgress: 1,
            shadowPerProgress: false,
            progressMultiplier: 1,
            perspective: true,
            prev: { translate: [0, 0, 0], rotate: [0, 0, 0], opacity: 1, scale: 1 },
            next: { translate: [0, 0, 0], rotate: [0, 0, 0], opacity: 1, scale: 1 }
        }
    };

    const MODULE_DEFAULTS = {
        navigation: {
            nextEl: null, prevEl: null, addIcons: true, hideOnClick: false,
            disabledClass: 'swiper-button-disabled', hiddenClass: 'swiper-button-hidden',
            lockClass: 'swiper-button-lock', navigationDisabledClass: 'swiper-navigation-disabled'
        },
        pagination: {
            el: null, type: 'bullets', bulletElement: 'span', clickable: false, hideOnClick: false,
            renderBullet: null, renderProgressbar: null, renderFraction: null, renderCustom: null,
            progressbarOpposite: false, dynamicBullets: false, dynamicMainBullets: 1,
            formatFractionCurrent: (n) => n, formatFractionTotal: (n) => n,
            bulletClass: 'swiper-pagination-bullet', bulletActiveClass: 'swiper-pagination-bullet-active',
            modifierClass: 'swiper-pagination-', currentClass: 'swiper-pagination-current',
            totalClass: 'swiper-pagination-total', hiddenClass: 'swiper-pagination-hidden',
            progressbarFillClass: 'swiper-pagination-progressbar-fill',
            progressbarOppositeClass: 'swiper-pagination-progressbar-opposite',
            clickableClass: 'swiper-pagination-clickable', lockClass: 'swiper-pagination-lock',
            horizontalClass: 'swiper-pagination-horizontal', verticalClass: 'swiper-pagination-vertical',
            paginationDisabledClass: 'swiper-pagination-disabled'
        },
        scrollbar: {
            el: null, dragSize: 'auto', hide: false, draggable: false, snapOnRelease: true,
            lockClass: 'swiper-scrollbar-lock', dragClass: 'swiper-scrollbar-drag',
            scrollbarDisabledClass: 'swiper-scrollbar-disabled',
            horizontalClass: 'swiper-scrollbar-horizontal', verticalClass: 'swiper-scrollbar-vertical'
        },
        autoplay: {
            delay: 3000, waitForTransition: true, disableOnInteraction: true,
            stopOnLastSlide: false, reverseDirection: false, pauseOnMouseEnter: false
        },
        freeMode: {
            momentum: true, momentumRatio: 1, momentumBounce: true, momentumBounceRatio: 1,
            momentumVelocityRatio: 1, sticky: false, minimumVelocity: 0.02
        },
        parallax: {},
        thumbs: {
            swiper: null, multipleActiveThumbs: true, autoScrollOffset: 0,
            slideThumbActiveClass: 'swiper-slide-thumb-active', thumbsContainerClass: 'swiper-thumbs'
        },
        zoom: {
            limitToOriginalSize: false, maxRatio: 3, minRatio: 1, toggle: true, panOnMouseMove: false, wheel: false,
            containerClass: 'swiper-zoom-container', zoomedSlideClass: 'swiper-slide-zoomed'
        },
        keyboard: { onlyInViewport: true, pageUpDown: true, speed: undefined },
        mousewheel: {
            releaseOnEdges: false, invert: false, forceToAxis: false, sensitivity: 1, eventsTarget: 'container',
            thresholdDelta: null, thresholdTime: null, noMousewheelClass: 'swiper-no-mousewheel'
        },
        virtual: {
            slides: [], cache: true, renderSlide: null, renderExternal: null, renderExternalUpdate: true,
            addSlidesBefore: 0, addSlidesAfter: 0, slidesPerViewAutoSlideSize: 320
        },
        hashNavigation: { replaceState: false, watchState: false, getSlideIndex: null },
        history: { root: '', replaceState: false, key: 'slides', keepQuery: false },
        controller: { control: null, inverse: false, by: 'slide' },
        a11y: {
            notificationClass: 'swiper-notification',
            prevSlideMessage: 'Предыдущий слайд', nextSlideMessage: 'Следующий слайд',
            firstSlideMessage: 'Это первый слайд', lastSlideMessage: 'Это последний слайд',
            paginationBulletMessage: 'Перейти к слайду {{index}}', slideLabelMessage: '{{index}} / {{slidesLength}}',
            containerMessage: null, containerRole: null, containerRoleDescriptionMessage: null,
            itemRoleDescriptionMessage: null, slideRole: 'group', id: null, scrollOnFocus: true, wrapperLiveRegion: true
        }
    };

    const extended = {};
    const plugins = [];
    const gestures = new Map();

    const isPlain = (v) => !!v && typeof v === 'object' && Object.getPrototypeOf(v) === Object.prototype;
    const clamp = (v, min, max) => Math.min(Math.max(v, min), max);
    const mod = (v, n) => ((v % n) + n) % n;
    const now = () => performance.now();
    const words = (s) => String(s || '').split(' ').filter(Boolean);
    const list = (v) => (v == null ? [] : Array.isArray(v) ? v : [v]);
    const abs = Math.abs;

    function merge(target, ...sources) {
        sources.forEach((source) => {
            if (!source) return;
            Object.keys(source).forEach((key) => {
                if (key === '__proto__' || key === 'constructor' || key === 'prototype') return;
                const value = source[key];
                if (value === undefined) return;
                if (isPlain(value)) target[key] = merge(isPlain(target[key]) ? target[key] : {}, value);
                else target[key] = value;
            });
        });
        return target;
    }

    function moduleValue(value) {
        if (value === true) return { enabled: true };
        if (!value) return { enabled: false };
        return isPlain(value) ? Object.assign({ enabled: true }, value) : value;
    }

    function buildParams(user) {
        const result = merge({}, DEFAULTS);
        Object.keys(MODULE_DEFAULTS).forEach((key) => {
            result[key] = merge({ enabled: key === 'a11y' }, MODULE_DEFAULTS[key]);
        });
        [extended, user].forEach((source) => {
            Object.keys(source || {}).forEach((key) => {
                merge(result, { [key]: MODULE_DEFAULTS[key] ? moduleValue(source[key]) : source[key] });
            });
        });
        return result;
    }

    function html(value) {
        const box = document.createElement('div');
        box.innerHTML = value;
        return Array.from(box.children);
    }

    function make(tag, className) {
        const el = document.createElement(tag);
        el.className = className || '';
        return el;
    }

    function bezier(x1, y1, x2, y2) {
        const at = (a, b, t) => 3 * a * t * (1 - t) * (1 - t) + 3 * b * t * t * (1 - t) + t * t * t;
        return (x) => {
            if (x <= 0) return 0;
            if (x >= 1) return 1;
            let lo = 0;
            let hi = 1;
            for (let i = 0; i < 22; i++) {
                const mid = (lo + hi) / 2;
                if (at(x1, x2, mid) < x) lo = mid;
                else hi = mid;
            }
            return at(y1, y2, (lo + hi) / 2);
        };
    }

    const EASE = bezier(0.25, 0.1, 0.25, 1);
    const EASE_OUT = bezier(0, 0, 0.58, 1);
    const NAMED = { ease: EASE, linear: (t) => t, 'ease-in': bezier(0.42, 0, 1, 1), 'ease-out': EASE_OUT, 'ease-in-out': bezier(0.42, 0, 0.58, 1) };

    function parseEasing(value) {
        value = String(value || '').trim();
        if (NAMED[value]) return NAMED[value];
        const m = value.match(/^cubic-bezier\(([^)]+)\)$/);
        const n = m ? m[1].split(',').map(parseFloat) : [];
        return n.length === 4 && n.every(isFinite) ? bezier(...n) : EASE;
    }

    class Zoomer {
        constructor(options) {
            this.options = options;
            this.state = null;
            this.pinch = null;
            this.inertia = null;
        }

        get scale() {
            return this.state ? this.state.scale : 1;
        }

        limits(target) {
            const max = Math.max(this.options.max(target), 0.01);
            return { max: Math.max(max, 1), min: Math.min(this.options.min ? this.options.min(target) : 1, 1) };
        }

        local(cx, cy) {
            const r = this.state.area.getBoundingClientRect();
            return { x: cx - r.left, y: cy - r.top };
        }

        begin(target, area) {
            if (this.state && this.state.target === target) return this.state;
            this.reset(false);
            const style = target.style;
            style.transition = 'none';
            style.transform = 'none';
            const r = target.getBoundingClientRect();
            const a = area.getBoundingClientRect();
            if (!r.width || !r.height) {
                style.transition = '';
                style.transform = '';
                return null;
            }
            this.state = {
                target, area, scale: 1, x: 0, y: 0, w: r.width, h: r.height,
                ox: r.left + r.width / 2 - a.left, oy: r.top + r.height / 2 - a.top
            };
            if (this.options.onBegin) this.options.onBegin(target);
            return this.state;
        }

        to(target, area, scale, cx, cy, animate) {
            this.stop();
            const lim = this.limits(target);
            scale = clamp(scale, lim.min, lim.max);
            if (abs(scale - 1) < 0.001) {
                this.reset(animate);
                return;
            }
            const z = this.begin(target, area);
            if (!z) return;
            const c = cx == null ? { x: area.clientWidth / 2, y: area.clientHeight / 2 } : this.local(cx, cy);
            const qx = (c.x - z.ox - z.x) / z.scale;
            const qy = (c.y - z.oy - z.y) / z.scale;
            z.scale = scale;
            z.x = c.x - z.ox - qx * scale;
            z.y = c.y - z.oy - qy * scale;
            this.apply(animate);
            this.changed();
        }

        changed() {
            const z = this.state;
            if (z && this.options.onChange) this.options.onChange(z.scale, z.target);
        }

        bounds() {
            const z = this.state;
            const range = (o, size, length) => {
                if (size <= length) return [length / 2 - o, length / 2 - o];
                return [length - o - size / 2, size / 2 - o];
            };
            return { x: range(z.ox, z.w * z.scale, z.area.clientWidth), y: range(z.oy, z.h * z.scale, z.area.clientHeight) };
        }

        apply(animate, free) {
            const z = this.state;
            if (!z) return;
            if (!free) {
                const b = this.bounds();
                z.x = clamp(z.x, b.x[0], b.x[1]);
                z.y = clamp(z.y, b.y[0], b.y[1]);
            }
            z.target.style.transition = animate ? 'transform ' + this.options.duration() + 'ms ease' : 'none';
            z.target.style.transform = 'translate3d(' + z.x + 'px, ' + z.y + 'px, 0) scale(' + z.scale + ')';
        }

        reset(animate) {
            this.stop();
            this.pinch = null;
            const z = this.state;
            if (!z) return;
            this.state = null;
            const style = z.target.style;
            const ms = animate ? this.options.duration() : 0;
            style.transition = ms ? 'transform ' + ms + 'ms ease' : 'none';
            style.transform = 'translate3d(0px, 0px, 0) scale(1)';
            const clear = () => {
                if (this.state && this.state.target === z.target) return;
                style.transition = 'none';
                style.transform = '';
                z.target.getBoundingClientRect();
                style.transition = '';
            };
            if (ms) setTimeout(clear, ms + 20);
            else clear();
            if (this.options.onEnd) this.options.onEnd(z.target);
            if (this.options.onChange) this.options.onChange(1, z.target);
        }

        startPan() {
            this.stop();
            const z = this.state;
            this.pan = z ? { x: z.x, y: z.y, samples: [] } : null;
        }

        movePan(dx, dy) {
            const z = this.state;
            if (!z || !this.pan) return;
            const t = now();
            const s = this.pan.samples;
            s.push({ t, x: dx, y: dy });
            while (s.length > 2 && t - s[0].t > 100) s.shift();
            z.x = this.pan.x + dx;
            z.y = this.pan.y + dy;
            this.apply(false);
        }

        endPan() {
            const s = this.pan ? this.pan.samples : [];
            this.pan = null;
            if (!this.state || s.length < 2) return;
            const a = s[0];
            const b = s[s.length - 1];
            const dt = b.t - a.t;
            if (dt <= 0 || now() - b.t > 80 || !this.options.duration()) return;
            let vx = (b.x - a.x) / dt;
            let vy = (b.y - a.y) / dt;
            if (Math.hypot(vx, vy) < 0.25) return;
            let last = now();
            const step = (time) => {
                const z = this.state;
                if (!z) return;
                const ms = clamp(time - last, 1, 32);
                last = time;
                const tx = z.x + vx * ms;
                const ty = z.y + vy * ms;
                z.x = tx;
                z.y = ty;
                this.apply(false);
                if (abs(z.x - tx) > 0.5) vx = 0;
                if (abs(z.y - ty) > 0.5) vy = 0;
                const decay = Math.pow(0.94, ms / 16);
                vx *= decay;
                vy *= decay;
                this.inertia = Math.hypot(vx, vy) < 0.02 ? null : requestAnimationFrame(step);
            };
            this.inertia = requestAnimationFrame(step);
        }

        startPinch(target, area, a, b) {
            this.stop();
            const z = this.begin(target, area);
            if (!z) return false;
            const c = this.local((a.x + b.x) / 2, (a.y + b.y) / 2);
            this.pinch = {
                d: Math.max(Math.hypot(a.x - b.x, a.y - b.y), 1), s: z.scale,
                qx: (c.x - z.ox - z.x) / z.scale, qy: (c.y - z.oy - z.y) / z.scale
            };
            return true;
        }

        movePinch(a, b) {
            const z = this.state;
            const p = this.pinch;
            if (!z || !p) return;
            const lim = this.limits(z.target);
            const c = this.local((a.x + b.x) / 2, (a.y + b.y) / 2);
            z.scale = clamp(p.s * Math.hypot(a.x - b.x, a.y - b.y) / p.d, lim.min * 0.6, lim.max * 1.25);
            z.x = c.x - z.ox - p.qx * z.scale;
            z.y = c.y - z.oy - p.qy * z.scale;
            this.apply(false, true);
        }

        endPinch() {
            this.pinch = null;
            const z = this.state;
            if (!z) return;
            const lim = this.limits(z.target);
            z.scale = clamp(z.scale, lim.min, lim.max);
            if (abs(z.scale - 1) < 0.05) {
                this.reset(true);
                return;
            }
            this.apply(true);
            this.changed();
        }

        wheelFactor(e) {
            const dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1);
            return Math.exp(-dy * (e.ctrlKey ? 0.01 : 0.0015));
        }

        stop() {
            if (this.inertia) cancelAnimationFrame(this.inertia);
            this.inertia = null;
        }
    }

    class Slider {
        constructor(el, params) {
            if (isPlain(el) && params === undefined) {
                params = el;
                el = params.el;
            }
            params = params || {};
            if (typeof el === 'string') {
                const found = document.querySelectorAll(el);
                if (found.length > 1) return Array.from(found).map((node) => new Slider(node, params));
                el = found[0];
            }
            if (el && el.swiper && !el.swiper.destroyed) return el.swiper;

            this.userParams = merge({}, params);
            this.params = buildParams(this.userParams);
            this.originalParams = merge({}, this.params);
            this.passedParams = merge({}, params);
            this.eventsListeners = {};
            this.eventsAnyListeners = [];
            this.hooks = {};
            this.slides = [];
            this.units = [];
            this.slidesGrid = [];
            this.snapGrid = [];
            this.snapUnits = [];
            this.slidesSizesGrid = [];
            this.classNames = [];
            this.pos = 0;
            this.rendered = 0;
            this.total = 0;
            this.size = 0;
            this.progress = 0;
            this.velocity = 0;
            this.activeIndex = 0;
            this.realIndex = 0;
            this.snapIndex = 0;
            this.previousIndex = undefined;
            this.previousRealIndex = undefined;
            this.previousSnapIndex = undefined;
            this.isBeginning = true;
            this.isEnd = false;
            this.isLocked = false;
            this.animating = false;
            this.allowClick = true;
            this.initialized = false;
            this.destroyed = false;
            this.enabled = this.params.enabled;
            this.touches = { startX: 0, startY: 0, currentX: 0, currentY: 0, diff: 0 };
            this.touch = null;
            this.currentBreakpoint = undefined;

            const install = (plugin) => {
                if (typeof plugin !== 'function') return;
                plugin({
                    swiper: this,
                    params: this.params,
                    extendParams: (defaults) => {
                        Object.keys(defaults).forEach((key) => {
                            const own = this.userParams[key];
                            const value = isPlain(defaults[key]) && typeof own === 'boolean' ? { enabled: own } : own;
                            this.params[key] = isPlain(defaults[key]) ? merge({}, defaults[key], value) : own === undefined ? defaults[key] : own;
                            if (isPlain(own) && isPlain(this.params[key]) && !('enabled' in own)) this.params[key].enabled = true;
                        });
                    },
                    on: (name, fn) => this.hook(name, fn),
                    once: (name, fn) => this.once(name, fn),
                    off: (name, fn) => this.off(name, fn),
                    emit: (name, ...args) => this.emit(name, ...args)
                });
            };
            MODULES.forEach((install_) => install_(this));
            plugins.concat(this.params.modules || []).forEach(install);
            Object.keys(this.params.on || {}).forEach((name) => this.on(name, this.params.on[name]));
            if (this.params.onAny) this.onAny(this.params.onAny);
            this.applyEffect();
            this.setAllow();
            if (el) this.el = el;
            if (this.params.init) this.init();
        }

        get translate() {
            return this.toTranslate(this.pos);
        }

        get rtlTranslate() {
            return !!this.rtl && this.isHorizontal();
        }

        get visibleSlidesIndexes() {
            return this.visibleUnits(this.rendered).map((u) => u.index);
        }

        get visibleSlides() {
            return this.visibleUnits(this.rendered).reduce((all, u) => all.concat(u.els), []);
        }

        get loopActive() {
            return !!this.looping;
        }

        toTranslate(pos) {
            const value = this.rtlTranslate ? pos : -pos;
            return value === 0 ? 0 : value;
        }

        fromTranslate(value) {
            return this.rtlTranslate ? value : -value;
        }

        isHorizontal() {
            return this.params.direction === 'horizontal';
        }

        isVertical() {
            return !this.isHorizontal();
        }

        hook(names, fn) {
            words(names).forEach((name) => (this.hooks[name] = this.hooks[name] || []).push(fn));
        }

        on(names, fn, priority) {
            if (typeof fn !== 'function') return this;
            words(names).forEach((name) => {
                const all = (this.eventsListeners[name] = this.eventsListeners[name] || []);
                if (priority) all.unshift(fn);
                else all.push(fn);
            });
            return this;
        }

        once(names, fn, priority) {
            if (typeof fn !== 'function') return this;
            const wrapped = function (...args) {
                this.off(names, wrapped);
                fn.apply(this, args);
            };
            wrapped.origin = fn;
            return this.on(names, wrapped, priority);
        }

        off(names, fn) {
            words(names).forEach((name) => {
                const all = this.eventsListeners[name];
                if (all) this.eventsListeners[name] = fn ? all.filter((f) => f !== fn && f.origin !== fn) : [];
            });
            return this;
        }

        onAny(fn, priority) {
            if (typeof fn === 'function' && !this.eventsAnyListeners.includes(fn)) this.eventsAnyListeners[priority ? 'unshift' : 'push'](fn);
            return this;
        }

        offAny(fn) {
            this.eventsAnyListeners = this.eventsAnyListeners.filter((f) => f !== fn);
            return this;
        }

        emit(names, ...args) {
            words(names).forEach((name) => {
                (this.hooks[name] || []).slice().forEach((fn) => fn.call(this, this, ...args));
                this.eventsAnyListeners.slice().forEach((fn) => fn.call(this, name, this, ...args));
                (this.eventsListeners[name] || []).slice().forEach((fn) => fn.call(this, this, ...args));
            });
            return this;
        }

        applyEffect() {
            const p = this.params;
            const effect = EFFECTS[p.effect];
            this.effect = effect || null;
            if (!effect) return;
            const over = { watchSlidesProgress: true };
            if (effect.stack) over.virtualTranslate = !p.cssMode;
            if (effect.single) Object.assign(over, { slidesPerView: 1, slidesPerGroup: 1, spaceBetween: 0, centeredSlides: false });
            if (p.effect === 'cube') over.resistanceRatio = 0;
            Object.assign(p, over);
        }

        setAllow() {
            this.allowSlideNext = this.params.allowSlideNext;
            this.allowSlidePrev = this.params.allowSlidePrev;
            this.allowTouchMove = this.params.allowTouchMove;
        }

        mount(el) {
            if (this.mounted) return true;
            el = el || this.el;
            if (typeof el === 'string') el = document.querySelector(el);
            if (!el) return false;
            const p = this.params;
            this.el = el;
            this.hostEl = el;
            const pick = () => Array.from(el.children).find((node) => node.classList.contains(p.wrapperClass)) || el.querySelector('.' + p.wrapperClass);
            let wrapper = pick();
            if (!wrapper && p.createElements) {
                wrapper = make('div', p.wrapperClass);
                Array.from(el.children).filter((node) => node.classList.contains(p.slideClass)).forEach((node) => wrapper.append(node));
                el.append(wrapper);
            }
            if (!wrapper) return false;
            el.swiper = this;
            this.wrapperEl = wrapper;
            this.slidesEl = wrapper;
            this.rtl = el.dir ? el.dir.toLowerCase() === 'rtl' : getComputedStyle(el).direction === 'rtl';
            this.mounted = true;
            return true;
        }

        init(el) {
            if (this.initialized || !this.mount(el)) return this;
            this.emit('beforeInit');
            this.setBreakpoint();
            this.addClasses();
            this.collect();
            this.updateSize();
            this.updateSlides();
            this.setGrabCursor();
            const start = this.params.initialSlide;
            const index = clamp(parseInt(start, 10) || 0, 0, Math.max(this.units.length - 1, 0));
            this.jumpTo(index, this.params.runCallbacksOnInit);
            this.attachEvents();
            this.initialized = true;
            this.lazyLoad();
            this.emit('init');
            this.emit('afterInit');
            return this;
        }

        addClasses() {
            const p = this.params;
            const flags = [
                'initialized', p.direction, p.freeMode.enabled && 'free-mode', p.autoHeight && 'autoheight', this.rtl && 'rtl',
                p.grid.rows > 1 && 'grid', p.grid.rows > 1 && p.grid.fill === 'column' && 'grid-column',
                p.cssMode && 'css-mode', p.centeredSlides && 'centered', p.watchSlidesProgress && 'watch-progress',
                this.effect && p.effect, this.effect && this.effect.is3d && '3d'
            ];
            this.classNames = flags.filter(Boolean).map((name) => p.containerModifierClass + name);
            this.el.classList.add(...this.classNames);
            this.emit('_containerClasses', this.classNames.join(' '));
        }

        removeClasses() {
            this.el.classList.remove(...this.classNames);
            this.classNames = [];
        }

        collect() {
            const p = this.params;
            this.slides = Array.from(this.slidesEl.children).filter((node) => node.classList && node.classList.contains(p.slideClass));
            if (!p.virtual.enabled) {
                this.slides.filter((node) => node.classList.contains(p.slideBlankClass)).forEach((node) => node.remove());
                this.slides = this.slides.filter((node) => node.isConnected || node.parentNode);
                const group = p.slidesPerGroup * (p.grid.rows > 1 ? p.grid.rows : 1);
                if (p.loop && p.loopAddBlankSlides && !p.cssMode && group > 1 && this.slides.length % group) {
                    for (let i = this.slides.length % group; i < group; i++) {
                        const blank = make('div', p.slideClass + ' ' + p.slideBlankClass);
                        this.slidesEl.append(blank);
                        this.slides.push(blank);
                    }
                }
            }
        }

        recalcSlides() {
            this.collect();
        }

        updateSize() {
            const p = this.params;
            const cs = getComputedStyle(this.el);
            const n = (v) => parseFloat(v) || 0;
            const width = p.width != null ? p.width : this.el.clientWidth - n(cs.paddingLeft) - n(cs.paddingRight);
            const height = p.height != null ? p.height : this.el.clientHeight - n(cs.paddingTop) - n(cs.paddingBottom);
            if ((width === 0 && this.isHorizontal()) || (height === 0 && this.isVertical())) return;
            this.width = width;
            this.height = height;
            this.size = this.isHorizontal() ? width : height;
        }

        space() {
            const v = this.params.spaceBetween;
            if (typeof v === 'string' && v.includes('%')) return parseFloat(v) / 100 * this.size;
            return parseFloat(v) || 0;
        }

        offsetOf(name) {
            const v = this.params[name];
            return (typeof v === 'function' ? v.call(this) : parseFloat(v)) || 0;
        }

        updateSlides() {
            const p = this.params;
            const horizontal = this.isHorizontal();
            const dim = horizontal ? 'width' : 'height';
            const space = this.space();
            const virtual = p.virtual.enabled;
            const rows = virtual ? 1 : Math.max(p.grid.rows || 1, 1);
            const auto = p.slidesPerView === 'auto';
            const perView = auto ? 1 : parseFloat(p.slidesPerView) || 1;
            const before = this.offsetOf('slidesOffsetBefore');
            const after = this.offsetOf('slidesOffsetAfter');
            const old = { slides: this.slidesCount, grid: this.slidesGrid.length, snap: this.snapGrid.length };
            this.gap = space;

            let unitSize = (this.size - (perView - 1) * space) / perView;
            if (p.roundLengths) unitSize = Math.floor(unitSize);
            this.unitSize = virtual && auto ? p.virtual.slidesPerViewAutoSlideSize : unitSize;

            const wrap = this.wrapperEl.style;
            const margin = horizontal ? (this.rtl ? 'marginLeft' : 'marginRight') : 'marginBottom';
            const dress = (slide) => {
                ['marginLeft', 'marginRight', 'marginBottom'].forEach((name) => {
                    if (name !== margin && slide.sfMargin === name) slide.style[name] = '';
                });
                slide.style[margin] = rows > 1 || !space ? '' : space + 'px';
                slide.sfMargin = margin;
                if (slide.sfDim && slide.sfDim !== dim) slide.style[slide.sfDim] = '';
                if (!auto) slide.style[dim] = this.unitSize + 'px';
                else if (slide.sfDim) slide.style[slide.sfDim] = '';
                slide.sfDim = auto ? null : dim;
            };
            this.dress = dress;

            let units = [];
            if (virtual) {
                const count = p.virtual.slides.length;
                for (let i = 0; i < count; i++) units.push({ index: i, els: [], size: this.unitSize });
                this.slides.forEach(dress);
            } else {
                const shown = this.slides.filter((slide) => getComputedStyle(slide).display !== 'none');
                shown.forEach(dress);
                const cols = Math.ceil(shown.length / rows);
                if (rows > 1) {
                    wrap[horizontal ? 'gridTemplateRows' : 'gridTemplateColumns'] = 'repeat(' + rows + ', minmax(0, 1fr))';
                    wrap[horizontal ? 'gridTemplateColumns' : 'gridTemplateRows'] = '';
                    wrap.gap = space + 'px';
                } else if (this.hadGrid) {
                    wrap.gridTemplateRows = wrap.gridTemplateColumns = wrap.gap = '';
                }
                shown.forEach((slide, i) => {
                    let col = i;
                    if (rows > 1) {
                        col = p.grid.fill === 'row' ? i % cols : Math.floor(i / rows);
                        const row = p.grid.fill === 'row' ? Math.floor(i / cols) : i % rows;
                        slide.style.gridRow = String((horizontal ? row : col) + 1);
                        slide.style.gridColumn = String((horizontal ? col : row) + 1);
                        slide.column = col;
                        slide.row = row;
                    } else if (this.hadGrid) {
                        slide.style.gridRow = slide.style.gridColumn = '';
                    }
                    if (!units[col]) units[col] = { index: col, els: [], size: 0 };
                    units[col].els.push(slide);
                });
                units.forEach((unit) => {
                    unit.size = auto ? Math.max(...unit.els.map((el) => this.measure(el))) : this.unitSize;
                });
                this.hadGrid = rows > 1;
            }

            let sum = 0;
            units.forEach((unit) => {
                unit.offset = sum;
                unit.shift = 0;
                sum += unit.size + space;
                unit.els.forEach((el) => { el.sfUnit = unit; });
            });
            const n = units.length;
            this.units = units;
            this.slidesCount = virtual ? n : this.slides.length;
            this.slidesSizesGrid = units.map((u) => u.size);
            this.total = sum;
            const content = Math.max(sum - space, 0);
            const biggest = Math.max(0, ...this.slidesSizesGrid);
            this.looping = p.loop && !p.cssMode && n > 1 && sum + 1 >= this.size + biggest ;
            if (p.loop && n > 1 && !this.looping && this.size > 0 && !this.loopWarned) {
                this.loopWarned = true;
                console.warn('SimflexSlider: слайдов не хватает для листания по кругу, loop отключён');
            }

            this.virtualSize = Math.max(content, this.size) + after;
            const centered = p.centeredSlides;
            let grid = units.map((u) => (centered ? u.offset + u.size / 2 - this.size / 2 : u.offset) - before);
            let snaps = [];
            const push = (pos, index) => snaps.push({ pos, index });
            const skip = Math.max(p.slidesPerGroupSkip || 0, 0);
            const group = Math.max(parseInt(p.slidesPerGroup, 10) || 1, 1);
            if (p.slidesPerGroupAuto && auto) {
                for (let i = 0; i < n;) {
                    push(grid[i], i);
                    let j = i + 1;
                    while (j < n && units[j].offset + units[j].size - units[i].offset <= this.size + 1) j++;
                    i = j;
                }
            } else {
                grid.forEach((pos, i) => {
                    if ((i - Math.min(skip, i)) % group === 0) push(pos, i);
                });
            }

            const max = this.virtualSize - this.size;
            if (!this.looping) {
                if (!centered) {
                    const inside = snaps.filter((s) => s.pos <= max + 0.5);
                    if (p.snapToSlideEdge && inside.length < snaps.length && max - inside[inside.length - 1].pos > 1) {
                        inside.push(snaps[inside.length]);
                    } else if (n && (!inside.length || max - inside[inside.length - 1].pos > 1)) {
                        const index = grid.findIndex((pos) => pos > max - 1);
                        inside.push({ pos: max, index: index === -1 ? n - 1 : index });
                    }
                    snaps = inside;
                } else if (p.centeredSlidesBounds) {
                    snaps.forEach((s) => { s.pos = clamp(s.pos, -before, Math.max(content - this.size + after, -before)); });
                    grid = grid.map((pos) => clamp(pos, -before, Math.max(content - this.size + after, -before)));
                }
                if (p.centerInsufficientSlides && content + before + after < this.size) {
                    const move = (this.size - content - before - after) / 2;
                    snaps = [{ pos: -move - before, index: 0 }];
                    grid = grid.map((pos) => pos - move);
                }
            }
            if (!snaps.length) snaps = [{ pos: 0, index: 0 }];
            if (p.roundLengths) {
                snaps.forEach((s) => { s.pos = Math.floor(s.pos); });
                grid = grid.map(Math.floor);
            }
            this.slidesGrid = grid;
            this.snapGrid = snaps.map((s) => s.pos);
            this.snapUnits = snaps.map((s) => s.index);
            if (p.cssMode) {
                const pad = before + (centered && n ? Math.max(this.size / 2 - units[0].size / 2, 0) : 0);
                const end = after + (centered && n ? Math.max(this.size / 2 - units[n - 1].size / 2, 0) : 0);
                this.cssPad = pad;
                wrap[horizontal ? 'paddingInlineStart' : 'paddingTop'] = pad ? pad + 'px' : '';
                wrap[horizontal ? 'paddingInlineEnd' : 'paddingBottom'] = end ? end + 'px' : '';
                if (n && rows === 1) units[n - 1].els.forEach((el) => { el.style[margin] = ''; });
            }
            if (p.setWrapperSize) wrap[dim] = this.virtualSize + space + 'px';
            if (this.looping || virtual) {
                units.forEach((u) => u.els.forEach((el) => el.setAttribute('data-swiper-slide-index', u.index)));
            }
            if (!this.looping) this.slides.forEach((slide) => this.place(slide, 0));
            this.checkOverflow();

            if (old.slides !== this.slidesCount) this.emit('slidesLengthChange');
            if (old.snap !== this.snapGrid.length) this.emit('snapGridLengthChange');
            if (old.grid !== grid.length) this.emit('slidesGridLengthChange');
            this.emit('slidesUpdated');
        }

        measure(slide) {
            const cs = getComputedStyle(slide);
            const h = this.isHorizontal();
            let size = parseFloat(h ? cs.width : cs.height) || 0;
            if (cs.boxSizing !== 'border-box') {
                const names = h ? ['paddingLeft', 'paddingRight', 'borderLeftWidth', 'borderRightWidth'] : ['paddingTop', 'paddingBottom', 'borderTopWidth', 'borderBottomWidth'];
                size += names.reduce((sum, name) => sum + (parseFloat(cs[name]) || 0), 0);
            }
            return this.params.roundLengths ? Math.floor(size) : size;
        }

        checkOverflow() {
            const p = this.params;
            const was = this.isLocked;
            const before = this.offsetOf('slidesOffsetBefore');
            this.isLocked = !!p.watchOverflow && !this.looping
                && (before && this.units.length ? this.size > this.total - this.gap + before * 2 : this.snapGrid.length === 1);
            if (p.allowSlideNext === true) this.allowSlideNext = !this.isLocked;
            if (p.allowSlidePrev === true) this.allowSlidePrev = !this.isLocked;
            if (was !== this.isLocked) this.emit(this.isLocked ? 'lock' : 'unlock');
        }

        place(slide, shift) {
            if (slide.sfShift === shift) return;
            const name = this.isHorizontal() ? 'left' : 'top';
            if (slide.sfSide && slide.sfSide !== name) slide.style[slide.sfSide] = '';
            slide.sfSide = name;
            slide.sfShift = shift;
            slide.style[name] = shift ? (this.rtlTranslate ? -shift : shift) + 'px' : '';
        }

        placeUnits(pos) {
            const jump = this.jump;
            if (this.looping) {
                const center = pos + this.size / 2;
                this.units.forEach((u) => {
                    const c = u.offset + u.size / 2;
                    u.shift = Math.round((center - c) / this.total) * this.total;
                });
            } else if (this.jumped) {
                this.units.forEach((u) => { u.shift = 0; });
            }
            if (jump) {
                this.units.forEach((u) => {
                    const own = u.index === jump.from || u.index === jump.to;
                    if (u.index === jump.from) u.shift = jump.fromOffset - u.offset;
                    if (u.index === jump.to) u.shift = jump.toOffset - u.offset;
                    u.els.forEach((el) => { el.style.visibility = own ? '' : 'hidden'; });
                });
                this.jumped = true;
            } else if (this.jumped) {
                this.jumped = false;
                this.units.forEach((u) => u.els.forEach((el) => { el.style.visibility = ''; }));
                if (!this.looping) this.units.forEach((u) => u.els.forEach((el) => this.place(el, 0)));
            }
            if ((this.looping || jump) && !this.params.virtual.enabled) this.units.forEach((u) => u.els.forEach((el) => this.place(el, u.shift)));
        }

        minTranslate() {
            return -this.snapGrid[0];
        }

        maxTranslate() {
            return -this.snapGrid[this.snapGrid.length - 1];
        }

        minPos() {
            return this.snapGrid[0];
        }

        maxPos() {
            return this.snapGrid[this.snapGrid.length - 1];
        }

        progressAt(pos) {
            if (this.looping) return mod(pos - this.minPos(), this.total) / this.total;
            const range = this.maxPos() - this.minPos();
            return range ? (pos - this.minPos()) / range : 0;
        }

        updateProgress(value) {
            const pos = value === undefined ? this.pos : this.fromTranslate(value);
            const min = this.minPos();
            const max = this.maxPos();
            const wasStart = this.isBeginning;
            const wasEnd = this.isEnd;
            this.progress = this.progressAt(pos);
            if (this.looping) {
                this.isBeginning = false;
                this.isEnd = false;
                this.progressLoop = this.progress;
            } else {
                this.isBeginning = max === min || pos - min < 1;
                this.isEnd = max === min || max - pos < 1;
                if (this.isBeginning && abs(pos - min) < 1) this.progress = 0;
                if (this.isEnd && max !== min && abs(pos - max) < 1) this.progress = 1;
            }
            if (this.isBeginning && !wasStart) this.emit('reachBeginning toEdge');
            if (this.isEnd && !wasEnd) this.emit('reachEnd toEdge');
            if ((wasStart && !this.isBeginning) || (wasEnd && !this.isEnd)) this.emit('fromEdge');
            this.emit('progress', this.progress);
        }

        unitProgress(unit, pos) {
            return (pos - this.slidesGrid[unit.index] - unit.shift) / (unit.size + this.gap || 1);
        }

        visibleUnits(pos) {
            return this.units.filter((u) => {
                const start = u.offset + u.shift - pos;
                return start + u.size > 1 && start < this.size - 1;
            });
        }

        updateSlidesProgress(value) {
            const pos = value === undefined ? this.rendered : this.fromTranslate(value);
            const p = this.params;
            this.units.forEach((u) => {
                u.progress = this.unitProgress(u, pos);
                const start = u.offset + u.shift - pos;
                const visible = start + u.size > 1 && start < this.size - 1;
                const fully = start >= -1 && start + u.size <= this.size + 1;
                u.els.forEach((el) => {
                    el.progress = u.progress;
                    el.originalProgress = u.progress;
                    el.swiperSlideOffset = u.offset + u.shift;
                    el.swiperSlideSize = u.size;
                    el.classList.toggle(p.slideVisibleClass, visible);
                    el.classList.toggle(p.slideFullyVisibleClass, fully);
                });
            });
        }

        indexAt(pos) {
            const g = this.slidesGrid;
            const n = g.length;
            if (!n) return 0;
            if (this.looping) {
                const base = Math.floor((pos - g[0]) / this.total);
                const local = pos - base * this.total;
                for (let i = 0; i < n; i++) {
                    const next = i + 1 < n ? g[i + 1] : g[0] + this.total;
                    if (local < next) return mod(local - g[i] < (next - g[i]) / 2 ? i : i + 1, n);
                }
                return n - 1;
            }
            let index = 0;
            for (let i = 0; i < n; i++) {
                if (i + 1 < n && pos >= g[i] - 0.5) index = pos < g[i + 1] - (g[i + 1] - g[i]) / 2 - 0.01 ? i : i + 1;
                else if (pos >= g[i] - 0.5) index = i;
            }
            return index;
        }

        snapFor(index) {
            let k = 0;
            for (let i = 0; i < this.snapUnits.length; i++) if (this.snapUnits[i] <= index) k = i;
            return k;
        }

        snapAt(k) {
            const m = this.snapGrid.length;
            return this.looping ? this.snapGrid[mod(k, m)] + Math.floor(k / m) * this.total : this.snapGrid[clamp(k, 0, m - 1)];
        }

        snapFloor(pos) {
            const m = this.snapGrid.length;
            let k = this.looping ? Math.floor((pos - this.snapGrid[0]) / this.total) * m : 0;
            const end = this.looping ? k + m : m - 1;
            while (k < end && this.snapAt(k + 1) <= pos + 0.5) k++;
            return k;
        }

        snapNear(pos) {
            const k = this.snapFloor(pos);
            return !this.looping && k === this.snapGrid.length - 1 ? k : pos - this.snapAt(k) > this.snapAt(k + 1) - pos ? k + 1 : k;
        }

        updateActiveIndex(value) {
            const index = value === undefined ? this.indexAt(this.pos) : value;
            const prev = this.activeIndex;
            const prevReal = this.realIndex;
            const prevSnap = this.snapIndex;
            const own = this.snapFor(index);
            const near = !this.looping && abs(this.snapGrid[own] - this.pos) < 1 ? own : mod(this.snapNear(this.pos), this.snapGrid.length);
            this.snapIndex = near;
            if (near !== prevSnap) {
                this.previousSnapIndex = prevSnap;
                if (index === prev) this.emit('snapIndexChange');
            }
            if (index === prev) return false;
            this.previousIndex = prev;
            this.previousRealIndex = prevReal;
            this.activeIndex = index;
            this.realIndex = index;
            this.emit('activeIndexChange');
            if (near !== prevSnap) this.emit('snapIndexChange');
            if (this.initialized || this.params.runCallbacksOnInit) {
                if (prevReal !== this.realIndex) this.emit('realIndexChange');
                this.emit('slideChange');
            }
            return true;
        }

        neighbour(step) {
            const n = this.units.length;
            const i = this.activeIndex + step;
            if (this.looping) return n > 1 ? this.units[mod(i, n)] : null;
            return this.units[i] || null;
        }

        updateSlidesClasses() {
            const p = this.params;
            const active = this.units[this.activeIndex];
            const next = this.neighbour(1);
            const prev = this.neighbour(-1);
            this.slides.forEach((slide) => {
                const u = slide.sfUnit;
                slide.classList.toggle(p.slideActiveClass, !!u && u === active);
                slide.classList.toggle(p.slideNextClass, !!u && u === next);
                slide.classList.toggle(p.slidePrevClass, !!u && u === prev);
            });
            this.emit('_slideClasses');
        }

        updateAutoHeight(speed) {
            if (!this.params.autoHeight || !this.units.length) return;
            const per = this.params.slidesPerView;
            const units = per === 'auto' || per > 1 ? this.visibleUnits(this.pos) : [this.units[this.activeIndex]];
            const heights = units.filter(Boolean).reduce((all, u) => all.concat(u.els.map((el) => el.offsetHeight)), []);
            const height = Math.max(0, ...heights);
            this.wrapperEl.style.transitionDuration = (speed || 0) + 'ms';
            if (height) this.wrapperEl.style.height = height + 'px';
        }

        slidesPerViewDynamic() {
            const p = this.params;
            if (typeof p.slidesPerView === 'number') return p.slidesPerView;
            let count = 0;
            let used = 0;
            for (let i = this.activeIndex; i < this.units.length; i++) {
                used += this.units[i].size;
                if (used > this.size + 1) break;
                count++;
                used += this.gap;
            }
            return Math.max(count, 1);
        }

        needProgress() {
            return this.params.watchSlidesProgress || this.params.parallax.enabled;
        }

        render(pos, byController) {
            this.rendered = pos;
            this.placeUnits(pos);
            const p = this.params;
            const h = this.isHorizontal();
            if (p.cssMode) {
                const offset = pos + (this.cssPad || 0);
                this.wrapperEl[h ? 'scrollLeft' : 'scrollTop'] = this.rtlTranslate ? -offset : offset;
            } else if (!p.virtualTranslate) {
                let t = this.toTranslate(pos);
                if (p.roundLengths) t = Math.floor(t);
                this.wrapperEl.style.transform = h ? 'translate3d(' + t + 'px, 0px, 0px)' : 'translate3d(0px, ' + t + 'px, 0px)';
            }
            this.emit('_position', pos);
            if (this.needProgress()) this.updateSlidesProgress();
            if (this.effect) this.effect.render(this, pos);
            this.emit('_render', pos);
            this.emit('setTranslate', this.toTranslate(pos), byController);
        }

        stopAnimation() {
            if (this.frame) cancelAnimationFrame(this.frame);
            clearTimeout(this.frameGuard);
            this.frame = null;
            this.finish = null;
            this.jump = null;
        }

        easing() {
            const value = getComputedStyle(this.wrapperEl).getPropertyValue('--swiper-wrapper-transition-timing-function');
            return parseEasing(value);
        }

        animate(to, speed, done, easing, byController) {
            this.stopAnimation();
            const from = this.rendered;
            const css = this.params.cssMode;
            const end = () => {
                this.stopAnimation();
                this.animating = false;
                this.render(to, byController);
                if (css) this.wrapperEl.style.scrollSnapType = '';
                if (done) done();
            };
            this.emit('setTransition', speed, byController);
            if (!(speed > 0) || document.hidden || abs(to - from) < 0.01) {
                end();
                return;
            }
            const ease = easing || this.easing();
            this.animating = true;
            if (css) this.wrapperEl.style.scrollSnapType = 'none';
            const start = now();
            const step = (time) => {
                const t = Math.max(time - start, 0) / speed;
                if (t >= 1) {
                    end();
                    return;
                }
                this.render(from + (to - from) * ease(t), byController);
                if (this.finish === end) this.frame = requestAnimationFrame(step);
            };
            this.finish = end;
            this.frame = requestAnimationFrame(step);
            this.frameGuard = setTimeout(() => { if (this.finish === end) end(); }, speed + 500);
        }

        normalize() {
            if (!this.looping || !this.total) return;
            const base = Math.floor((this.pos - this.minPos() + 0.5) / this.total) * this.total;
            if (!base) return;
            this.pos -= base;
            this.rendered -= base;
            this.render(this.rendered);
        }

        loopFix() {
            this.emit('beforeLoopFix');
            this.normalize();
            this.emit('loopFix');
        }

        transitionStart(run, direction) {
            this.emitTransition('Start', run, direction);
        }

        transitionEnd(run, direction) {
            this.animating = false;
            this.emitTransition('End', run, direction);
        }

        emitTransition(step, run, direction) {
            if (run === false) return;
            const move = this.move || {};
            const dir = direction || move.direction || 'reset';
            this.emit('transition' + step);
            if (!move.changed) {
                if (dir === 'reset') this.emit('slideResetTransition' + step);
                return;
            }
            this.emit('slideChangeTransition' + step);
            this.emit((dir === 'next' ? 'slideNextTransition' : 'slidePrevTransition') + step);
        }

        jumpTo(index, run) {
            const n = this.units.length;
            if (!n) {
                this.pos = this.minPos();
                this.updateProgress();
                this.render(this.pos);
                return;
            }
            this.stopAnimation();
            const k = this.snapFor(clamp(index, 0, n - 1));
            this.pos = this.snapGrid[k];
            this.updateProgress();
            this.updateActiveIndex(this.params.normalizeSlideIndex ? this.settledIndex(this.pos, index) : index);
            this.updateSlidesClasses();
            this.render(this.pos);
            this.updateAutoHeight(0);
            if (run === false) return;
        }

        settledIndex(pos, index) {
            const own = this.slidesGrid[index];
            if (own !== undefined && !this.looping && abs(own - pos) < 1) return index;
            if (this.params.centeredSlides && !this.looping) return index;
            return this.indexAt(pos);
        }

        go(pos, index, speed, run, internal, easing) {
            speed = speed === undefined || speed === null ? this.params.speed : speed;
            const from = this.pos;
            const visual = this.rendered;
            const settled = this.params.normalizeSlideIndex || this.looping ? this.settledIndex(pos, index) : index;
            const changed = settled !== this.activeIndex;
            const oldIndex = this.activeIndex;
            if (!changed && abs(pos - from) < 0.5 && abs(pos - visual) < 0.5) {
                this.pos = pos;
                this.stopAnimation();
                this.animating = false;
                this.updateProgress();
                this.updateActiveIndex(settled);
                this.updateAutoHeight(speed);
                this.render(pos);
                return false;
            }
            if (this.animating && this.finish) {
                this.animating = false;
                this.emitTransition('End', this.moveRun);
            }
            const direction = pos > from + 0.5 ? 'next' : pos < from - 0.5 ? 'prev' : changed ? (settled > oldIndex ? 'next' : 'prev') : 'reset';
            this.move = { changed, direction: changed ? direction : 'reset' };
            this.moveRun = run;
            this.swipeDirection = direction === 'reset' ? undefined : direction;
            if (run !== false) {
                this.emit('beforeTransitionStart', speed, internal);
                if (changed) this.emit('beforeSlideChangeStart');
            }
            this.pos = pos;
            this.updateProgress();
            this.updateActiveIndex(settled);
            this.updateSlidesClasses();
            this.updateAutoHeight(speed);
            this.lazyLoad();
            this.transitionStart(run);
            const done = () => {
                this.normalize();
                this.transitionEnd(run);
            };
            const far = this.units[oldIndex] && abs(pos - visual) > (this.units[oldIndex].size + this.gap) * 1.5;
            if (this.params.jumpOver && changed && far && speed > 0 && !this.params.virtual.enabled && !this.params.cssMode && !this.effect) {
                const side = pos > visual ? 1 : -1;
                const u = this.units[oldIndex];
                const step = (this.size + this.gap) * side;
                this.stopAnimation();
                const drift = visual - this.slidesGrid[oldIndex] - (this.looping ? Math.round((visual - this.slidesGrid[oldIndex]) / this.total) * this.total : 0);
                const start = pos - step + drift;
                const target = this.units[settled];
                const inset = this.slidesGrid[settled] - target.offset;
                const insetFrom = this.slidesGrid[oldIndex] - u.offset;
                this.rendered = start;
                const plan = { from: oldIndex, to: settled, fromOffset: pos - step - insetFrom, toOffset: pos - inset };
                this.animate(pos, speed, done, easing);
                if (this.finish) {
                    this.jump = plan;
                    this.render(start);
                }
                return true;
            }
            this.animate(pos, speed, done, easing);
            return true;
        }

        slideTo(index, speed, run, internal, initial) {
            index = parseInt(index, 10);
            if (!isFinite(index)) index = 0;
            const n = this.units.length;
            if (!n || this.destroyed || !this.wrapperEl) return false;
            if (!this.enabled && !internal && !initial) return false;
            if (this.animating && this.params.preventInteractionOnTransition && !internal) return false;
            index = this.looping ? mod(index, n) : clamp(index, 0, n - 1);
            const k = this.snapFor(index);
            let pos = this.snapGrid[k];
            if (this.looping) pos += Math.round((this.pos - pos) / this.total) * this.total;
            if (this.initialized && index !== this.activeIndex) {
                if (!this.allowSlideNext && pos > this.pos + 0.5) return false;
                if (!this.allowSlidePrev && pos < this.pos - 0.5) return false;
            }
            return this.go(pos, index, speed, run !== false, internal);
        }

        slideToLoop(index, speed, run, internal) {
            return this.slideTo(index, speed, run, internal);
        }

        slideToSnap(k, speed, run, internal, easing) {
            const m = this.snapGrid.length;
            if (!this.looping) k = clamp(k, 0, m - 1);
            const unit = this.snapUnits[mod(k, m)];
            return this.go(this.snapAt(k), unit, speed, run !== false, internal, easing);
        }

        busy(internal) {
            return !this.enabled || this.destroyed || !this.units.length || (this.animating && this.params.preventInteractionOnTransition && !internal);
        }

        slideNext(speed, run, internal) {
            if (this.busy(internal)) return false;
            if (this.params.rewind && this.isEnd && !this.looping) return this.slideTo(0, speed, run, internal);
            if (!this.allowSlideNext) return false;
            const k = this.snapFloor(this.pos);
            if (!this.looping && k >= this.snapGrid.length - 1) return this.slideToSnap(k, speed, run, internal);
            let to = k + 1;
            while (!this.looping && to < this.snapGrid.length - 1 && this.snapGrid[to] - this.pos < 0.5) to++;
            return this.slideToSnap(to, speed, run, internal);
        }

        slidePrev(speed, run, internal) {
            if (this.busy(internal)) return false;
            if (this.params.rewind && this.isBeginning && !this.looping) return this.slideTo(this.units.length - 1, speed, run, internal);
            if (!this.allowSlidePrev) return false;
            const k = this.snapFloor(this.pos);
            let to = this.pos - this.snapAt(k) > 1 ? k : k - 1;
            while (!this.looping && to > 0 && this.pos - this.snapGrid[to] < 0.5) to--;
            return this.slideToSnap(to, speed, run, internal);
        }

        slideReset(speed, run, internal) {
            return this.slideToSnap(this.snapNear(this.snapPosOf(this.activeIndex)), speed, run, internal);
        }

        snapPosOf(index) {
            const pos = this.snapGrid[this.snapFor(index)];
            return this.looping ? pos + Math.round((this.pos - pos) / this.total) * this.total : pos;
        }

        slideToClosest(speed, run, internal, threshold) {
            const k = this.snapFloor(this.pos);
            const a = this.snapAt(k);
            const b = this.snapAt(k + 1);
            const part = b > a ? (this.pos - a) / (b - a) : 0;
            return this.slideToSnap(part >= (threshold === undefined ? 0.5 : threshold) ? k + 1 : k, speed, run, internal);
        }

        translateTo(value, speed, run, bounds, internal) {
            if (!this.enabled || (this.animating && this.params.preventInteractionOnTransition && !internal)) return false;
            let pos = this.fromTranslate(value);
            if (bounds !== false && !this.looping) pos = clamp(pos, this.minPos(), this.maxPos());
            return this.go(pos, this.indexAt(pos), speed, run !== false, internal);
        }

        setTranslate(value, byController) {
            this.stopAnimation();
            this.pos = this.fromTranslate(value);
            this.updateProgress();
            this.render(this.pos, byController);
        }

        setTransition(duration, byController) {
            this.emit('setTransition', duration, byController);
        }

        getTranslate() {
            return this.toTranslate(this.rendered);
        }

        setProgress(progress, speed) {
            const pos = this.minPos() + (this.maxPos() - this.minPos()) * clamp(progress, 0, 1);
            this.go(pos, this.indexAt(pos), speed === undefined ? 0 : speed, true);
        }

        setGrabCursor(moving) {
            if (!this.params.grabCursor || !this.params.simulateTouch || this.isLocked || this.params.cssMode) return;
            const el = this.params.touchEventsTarget === 'container' ? this.el : this.wrapperEl;
            el.style.cursor = moving ? 'grabbing' : 'grab';
        }

        unsetGrabCursor() {
            [this.el, this.wrapperEl].forEach((el) => { if (el) el.style.cursor = ''; });
        }

        enable() {
            if (this.enabled) return;
            this.enabled = true;
            this.setGrabCursor();
            this.emit('enable');
        }

        disable() {
            if (!this.enabled) return;
            this.enabled = false;
            this.cancelTouch();
            this.unsetGrabCursor();
            this.emit('disable');
        }

        update() {
            if (!this.initialized || this.destroyed) return;
            this.setBreakpoint();
            this.collect();
            this.updateSize();
            const wasEnd = this.isEnd && !this.isBeginning;
            const free = this.params.freeMode.enabled && !this.params.freeMode.sticky;
            const ratio = this.progress;
            this.updateSlides();
            this.settle(wasEnd, free, ratio);
            this.emit('update');
        }

        settle(wasEnd, free) {
            if (this.touch && this.touch.moved) return;
            const per = this.params.slidesPerView;
            const n = this.units.length;
            this.finishNow();
            if (free && !this.looping) {
                this.pos = clamp(this.pos, this.minPos(), Math.max(this.maxPos(), this.minPos()));
                this.updateProgress();
                this.updateActiveIndex();
                this.updateSlidesClasses();
                this.render(this.pos);
                return;
            }
            const last = wasEnd && (per === 'auto' || per > 1) && !this.params.centeredSlides && !this.looping;
            this.jumpTo(last ? n - 1 : Math.min(this.activeIndex, Math.max(n - 1, 0)));
        }

        finishNow() {
            if (this.animating && this.finish) this.finish();
        }

        resize() {
            if (this.destroyed || !this.initialized) return;
            const w = this.el.clientWidth;
            const h = this.el.clientHeight;
            if (w === this.lastW && h === this.lastH) return;
            const same = w === this.lastW && this.isHorizontal();
            this.lastW = w;
            this.lastH = h;
            if (!w || (this.isVertical() && !h)) return;
            this.emit('beforeResize');
            if (same && !this.params.breakpoints && this.params.autoHeight) {
                this.height = h;
            } else {
                this.setBreakpoint();
                this.updateSize();
                const wasEnd = this.isEnd && !this.isBeginning;
                this.updateSlides();
                this.settle(wasEnd, this.params.freeMode.enabled && !this.params.freeMode.sticky);
            }
            this.emit('resize');
        }

        getBreakpoint(points, base, container) {
            if (!points) return undefined;
            base = base || 'window';
            const node = base === 'container' ? container : base === 'window' ? null : document.querySelector(base);
            const width = node ? node.clientWidth : global.innerWidth;
            const height = node ? node.clientHeight : global.innerHeight;
            const all = Object.keys(points).map((key) => ({
                key, value: key.charAt(0) === '@' ? parseFloat(key.slice(1)) * height : parseFloat(key)
            })).sort((a, b) => a.value - b.value);
            let match = 'max';
            all.forEach((point) => {
                const ok = node ? point.value <= width : global.matchMedia('(min-width: ' + point.value + 'px)').matches;
                if (ok) match = point.key;
            });
            return match;
        }

        setBreakpoint() {
            const points = this.userParams.breakpoints || extended.breakpoints;
            if (!points || !Object.keys(points).length) return;
            const key = this.getBreakpoint(points, this.params.breakpointsBase, this.el);
            if (key === this.currentBreakpoint) return;
            const first = this.currentBreakpoint === undefined;
            const oldDirection = this.params.direction;
            this.currentBreakpoint = key;
            const extra = points[key];
            const base = merge({}, this.userParams);
            if (this.runtimeDirection) base.direction = this.runtimeDirection;
            if (extra) {
                Object.keys(extra).forEach((name) => {
                    if (MODULE_DEFAULTS[name] && typeof extra[name] === 'boolean') {
                        base[name] = Object.assign({}, isPlain(base[name]) ? base[name] : {}, { enabled: extra[name] });
                    } else {
                        merge(base, { [name]: extra[name] });
                    }
                });
            }
            const kept = this.params;
            this.params = buildParams(base);
            Object.keys(kept).forEach((name) => { if (!(name in this.params)) this.params[name] = kept[name]; });
            ['effect', 'on', 'modules', 'el'].forEach((name) => { this.params[name] = kept[name]; });
            this.applyEffect();
            this.setAllow();
            if (this.initialized) {
                this.removeClasses();
                this.addClasses();
                this.collect();
                if (this.params.direction !== oldDirection) this.clearDirection();
            }
            if (extra && extra.enabled !== undefined) this[extra.enabled ? 'enable' : 'disable']();
            if (!first || this.initialized) this.emit('_params');
            this.emit('breakpoint', extra || this.params);
        }

        clearDirection() {
            this.slides.forEach((slide) => {
                ['width', 'height', 'marginLeft', 'marginRight', 'marginBottom', 'left', 'top'].forEach((name) => { slide.style[name] = ''; });
                slide.sfDim = slide.sfMargin = slide.sfSide = null;
                slide.sfShift = undefined;
            });
            this.wrapperEl.style.transform = '';
        }

        changeDirection(direction, needUpdate) {
            const old = this.params.direction;
            direction = direction || (old === 'horizontal' ? 'vertical' : 'horizontal');
            if (direction === old || (direction !== 'horizontal' && direction !== 'vertical')) return this;
            this.finishNow();
            this.removeClasses();
            this.params.direction = direction;
            this.runtimeDirection = direction;
            this.addClasses();
            this.clearDirection();
            this.emit('_params');
            this.emit('changeDirection');
            if (needUpdate !== false) this.update();
            return this;
        }

        changeLanguageDirection(direction) {
            const rtl = direction === 'rtl';
            if (rtl === this.rtl) return;
            this.finishNow();
            this.removeClasses();
            this.rtl = rtl;
            this.el.dir = direction;
            this.addClasses();
            this.clearDirection();
            this.update();
        }

        getSlideIndex(slide) {
            return this.units.length && slide && slide.sfUnit ? slide.sfUnit.index : -1;
        }

        getSlideIndexByData(index) {
            const slide = this.slides.find((el) => +el.getAttribute('data-swiper-slide-index') === index);
            return slide ? this.getSlideIndex(slide) : index;
        }

        getSlideClasses(slide) {
            return Array.from(slide.classList).filter((name) => name.indexOf('swiper-slide') === 0 || name.indexOf(this.params.slideClass) === 0).join(' ');
        }

        updateClickedSlide(target) {
            const slide = target && target.closest ? target.closest('.' + this.params.slideClass) : null;
            const own = slide && slide.parentNode === this.slidesEl ? slide : null;
            this.clickedSlide = own || undefined;
            this.clickedIndex = own ? this.getSlideIndex(own) : undefined;
        }

        attachEvents() {
            const p = this.params;
            const add = (target, name, fn, options) => {
                target.addEventListener(name, fn, options);
                this.detachers.push(() => target.removeEventListener(name, fn, options));
            };
            this.detachers = this.detachers || [];
            this.lastW = this.el.clientWidth;
            this.lastH = this.el.clientHeight;
            this.moveHandler = (e) => this.onTouchMove(e);
            this.endHandler = (e) => this.onTouchEnd(e);
            add(this.el, 'pointerdown', (e) => this.onTouchStart(e));
            add(this.el, 'dragstart', (e) => {
                if (this.touch && this.allowTouchMove && !this.isLocked) e.preventDefault();
            });
            add(this.el, 'click', (e) => {
                if (this.allowClick) return;
                if (this.params.preventClicks) e.preventDefault();
                if (this.params.preventClicksPropagation) {
                    e.stopPropagation();
                    e.stopImmediatePropagation();
                }
            }, true);
            add(this.el, 'load', (e) => this.onLoad(e), true);
            if (p.cssMode) add(this.wrapperEl, 'scroll', () => this.onScroll(), { passive: true });

            let queued = null;
            const resize = () => {
                if (queued) return;
                queued = requestAnimationFrame(() => {
                    queued = null;
                    this.resize();
                });
            };
            this.detachers.push(() => cancelAnimationFrame(queued));
            if (p.resizeObserver && global.ResizeObserver) {
                const ro = new ResizeObserver(resize);
                ro.observe(this.el);
                this.detachers.push(() => ro.disconnect());
            }
            if (p.updateOnWindowResize) {
                add(global, 'resize', () => {
                    if (this.params.breakpoints || !global.ResizeObserver) this.lastW = -1;
                    resize();
                });
                add(global, 'orientationchange', () => {
                    this.emit('orientationchange');
                    resize();
                });
            }
            if (p.observer) {
                const watch = (target, options) => {
                    const mo = new MutationObserver((records) => {
                        const real = records.some((r) => !(r.type === 'childList' && r.target === this.el && !Array.from(r.addedNodes).concat(Array.from(r.removedNodes)).length));
                        if (!real || this.observing) return;
                        this.observing = true;
                        requestAnimationFrame(() => {
                            this.observing = false;
                            if (this.destroyed) return;
                            this.update();
                            this.emit('observerUpdate', records[0]);
                        });
                    });
                    mo.observe(target, options);
                    this.detachers.push(() => mo.disconnect());
                };
                if (p.observeParents) {
                    for (let node = this.el.parentElement; node; node = node.parentElement) watch(node, { attributes: true, attributeFilter: ['class', 'style', 'hidden'] });
                }
                watch(this.el, { childList: !!p.observeSlideChildren, subtree: !!p.observeSlideChildren });
                watch(this.wrapperEl, { childList: true });
            }
        }

        detachEvents() {
            (this.detachers || []).forEach((fn) => fn());
            this.detachers = [];
            this.unlisten();
        }

        listen() {
            document.addEventListener('pointermove', this.moveHandler, { passive: false });
            document.addEventListener('pointerup', this.endHandler);
            document.addEventListener('pointercancel', this.endHandler);
        }

        unlisten() {
            if (!this.moveHandler) return;
            document.removeEventListener('pointermove', this.moveHandler, { passive: false });
            document.removeEventListener('pointerup', this.endHandler);
            document.removeEventListener('pointercancel', this.endHandler);
        }

        onScroll() {
            if (!this.enabled) return;
            const raw = this.isHorizontal() ? this.wrapperEl.scrollLeft : this.wrapperEl.scrollTop;
            const pos = abs(raw) - (this.cssPad || 0);
            if (this.animating || abs(pos - this.rendered) < 0.6) return;
            this.pos = pos;
            this.rendered = pos;
            this.updateProgress();
            this.updateActiveIndex();
            this.updateSlidesClasses();
            if (this.needProgress()) this.updateSlidesProgress();
            if (this.effect) this.effect.render(this, pos);
            this.emit('_render', pos);
            this.emit('setTranslate', this.translate, false);
        }

        onLoad(e) {
            const img = e.target;
            if (!img || img.tagName !== 'IMG') return;
            this.removePreloader(img);
            const per = this.params.slidesPerView;
            if ((per === 'auto' || this.params.autoHeight) && !(this.touch && this.touch.moved)) {
                clearTimeout(this.loadTimer);
                this.loadTimer = setTimeout(() => {
                    if (this.destroyed) return;
                    if (per === 'auto' && !this.animating) this.update();
                    else this.updateAutoHeight(0);
                }, 50);
            }
        }

        removePreloader(img) {
            const slide = img.closest('.' + this.params.slideClass);
            const loader = slide && slide.querySelector('.' + this.params.lazyPreloaderClass);
            if (loader) loader.remove();
        }

        lazyLoad() {
            const p = this.params;
            this.slides.forEach((slide) => {
                slide.querySelectorAll('img').forEach((img) => { if (img.complete && img.naturalWidth) this.removePreloader(img); });
            });
            if (!p.lazyPreload || !p.lazyPreloadPrevNext) return;
            const n = this.units.length;
            const per = Math.ceil(this.slidesPerViewDynamic());
            for (let i = this.activeIndex - p.lazyPreloadPrevNext; i < this.activeIndex + per + p.lazyPreloadPrevNext; i++) {
                const unit = this.units[this.looping ? mod(i, n) : i];
                if (unit) unit.els.forEach((el) => el.querySelectorAll('[loading="lazy"]').forEach((img) => img.removeAttribute('loading')));
            }
        }

        onTouchStart(e) {
            const p = this.params;
            if (!this.enabled || this.destroyed || this.touch) return;
            if (e.pointerType === 'mouse' && (e.button !== 0 || !p.simulateTouch)) return;
            if (this.animating && p.preventInteractionOnTransition) return;
            const target = e.target;
            if (p.touchEventsTarget === 'wrapper' && !this.wrapperEl.contains(target)) return;
            const inside = (node) => !!node && this.el.contains(node);
            if (p.noSwiping) {
                const selector = p.noSwipingSelector || '.' + p.noSwipingClass;
                if (inside(target.closest(selector))) {
                    this.allowClick = true;
                    return;
                }
            }
            let blocked = !this.allowTouchMove || p.cssMode;
            if (p.swipeHandler) {
                const handlers = typeof p.swipeHandler === 'string' ? Array.from(document.querySelectorAll(p.swipeHandler)) : list(p.swipeHandler);
                if (!handlers.some((node) => node.contains(target))) blocked = true;
            }
            const x = e.clientX;
            const edge = p.edgeSwipeDetection && p.edgeSwipeDetection !== 'false';
            if (edge && (x <= p.edgeSwipeThreshold || x >= global.innerWidth - p.edgeSwipeThreshold)) {
                if (p.edgeSwipeDetection === 'prevent') e.preventDefault();
                else return;
            }
            if (p.touchStartForcePreventDefault) e.preventDefault();
            this.allowClick = true;
            this.swipeDirection = undefined;
            this.touches = { startX: x, startY: e.clientY, currentX: x, currentY: e.clientY, diff: 0 };
            this.touch = { id: e.pointerId, target, time: now(), x, y: e.clientY, moved: false, blocked, samples: [], type: e.pointerType };
            this.listen();
            this.emit('touchStart', e);
        }

        releaseTouch() {
            const t = this.touch;
            this.touch = null;
            this.unlisten();
            if (t && gestures.get(t.id) === this) gestures.delete(t.id);
            this.el.classList.remove('swiper-dragging');
            this.setGrabCursor(false);
            return t;
        }

        cancelTouch() {
            const t = this.touch;
            if (!t) return;
            this.releaseTouch();
            if (t.moved) this.slideReset();
        }

        onTouchMove(e) {
            const t = this.touch;
            const p = this.params;
            if (!t || t.id !== e.pointerId) return;
            if (t.type === 'mouse' && e.buttons === 0) {
                this.onTouchEnd(e);
                return;
            }
            const h = this.isHorizontal();
            const T = this.touches;
            T.currentX = e.clientX;
            T.currentY = e.clientY;
            if (!t.moved) {
                const dx = e.clientX - t.x;
                const dy = e.clientY - t.y;
                const owner = gestures.get(t.id);
                if (owner && owner !== this) {
                    this.releaseTouch();
                    return;
                }
                if (Math.hypot(dx, dy) < Math.max(p.threshold, 1)) return;
                this.allowClick = t.blocked;
                if (t.blocked) {
                    t.far = true;
                    return;
                }
                const angle = Math.atan2(abs(dy), abs(dx)) * 180 / Math.PI;
                if ((h ? angle : 90 - angle) > p.touchAngle) {
                    this.emit('touchMoveOpposite', e);
                    this.releaseTouch();
                    return;
                }
                const forward = ((h ? dx : dy) * (this.rtlTranslate ? -1 : 1)) < 0;
                if (this.isLocked || (p.touchReleaseOnEdges && !this.looping && ((this.isEnd && forward) || (this.isBeginning && !forward)))) {
                    this.releaseTouch();
                    return;
                }
                if (this.zoomHolds && this.zoomHolds(dx, dy)) {
                    this.releaseTouch();
                    return;
                }
                gestures.set(t.id, this);
                t.moved = true;
                if (this.animating) {
                    this.stopAnimation();
                    this.pos = this.rendered;
                    this.transitionEnd(this.moveRun);
                } else {
                    this.stopAnimation();
                    this.pos = this.rendered;
                }
                if (this.looping) this.normalize();
                this.placeUnits(this.rendered);
                t.start = this.pos;
                t.x = e.clientX;
                t.y = e.clientY;
                t.dragTime = now();
                t.wasStart = this.isBeginning;
                t.wasEnd = this.isEnd;
                this.el.classList.add('swiper-dragging');
                this.setGrabCursor(true);
                const selection = global.getSelection && global.getSelection();
                if (selection && !selection.isCollapsed) selection.removeAllRanges();
                this.emit('sliderFirstMove', e);
            }
            if (e.cancelable) e.preventDefault();
            if (p.touchMoveStopPropagation && !p.nested) e.stopPropagation();
            this.emit('touchMove', e);
            let diff = (h ? e.clientX - t.x : e.clientY - t.y) * p.touchRatio;
            T.diff = diff;
            if (this.rtlTranslate) diff = -diff;
            if (p.oneWayMovement) diff = -abs(diff);
            this.swipeDirection = diff > 0 ? 'prev' : diff < 0 ? 'next' : this.swipeDirection;
            this.touchesDirection = this.swipeDirection || '';
            let pos = t.start - diff;
            if (!this.allowSlideNext && pos > t.start) pos = t.start;
            if (!this.allowSlidePrev && pos < t.start) pos = t.start;
            if (p.resistance && !this.looping) {
                const min = this.minPos();
                const max = Math.max(this.maxPos(), min);
                if (pos < min) pos = p.resistanceRatio ? min - Math.pow(min - pos, p.resistanceRatio) : min;
                if (pos > max) pos = p.resistanceRatio ? max + Math.pow(pos - max, p.resistanceRatio) : max;
            }
            const time = now();
            t.samples.push({ t: time, p: pos });
            while (t.samples.length > 2 && time - t.samples[0].t > 100) t.samples.shift();
            t.pos = pos;
            this.emit('sliderMove', e);
            if (!p.followFinger) return;
            this.pos = pos;
            this.updateProgress();
            if (p.freeMode.enabled || p.watchSlidesProgress) {
                this.updateActiveIndex();
                this.updateSlidesClasses();
            }
            this.render(pos);
        }

        onTouchEnd(e) {
            const t = this.touch;
            if (!t || t.id !== e.pointerId) return;
            const p = this.params;
            this.releaseTouch();
            this.emit('touchEnd', e);
            if (!t.moved) {
                this.allowClick = true;
                if (e.type !== 'pointerup' || t.far) return;
                this.updateClickedSlide(t.target);
                this.emit('tap click', e);
                const time = now();
                if (this.lastTap && time - this.lastTap < 300) {
                    this.lastTap = 0;
                    this.emit('doubleTap doubleClick', e);
                } else {
                    this.lastTap = time;
                }
                if (p.slideToClickedSlide && this.clickedIndex !== undefined && this.clickedIndex !== this.activeIndex) this.slideTo(this.clickedIndex);
                return;
            }
            setTimeout(() => { this.allowClick = true; }, 0);
            const pos = t.pos === undefined ? this.pos : t.pos;
            if (!p.followFinger) this.pos = t.start;
            if (p.freeMode.enabled && !p.cssMode) {
                this.releaseFree(t, pos);
                return;
            }
            const forward = pos > t.start || (pos === t.start && this.swipeDirection === 'next');
            const moved = pos - t.start;
            if (abs(moved) < 0.5) {
                this.slideReset();
                return;
            }
            if (!this.looping && (pos < this.minPos() || pos > this.maxPos())) {
                if (p.rewind && t.wasEnd && forward) this.slideTo(0);
                else if (p.rewind && t.wasStart && !forward) this.slideTo(this.units.length - 1);
                else this.slideToSnap(forward ? this.snapGrid.length - 1 : 0);
                return;
            }
            const k = this.snapFloor(pos);
            const a = this.snapAt(k);
            const b = this.snapAt(k + 1);
            const ratio = b > a ? (pos - a) / (b - a) : 0;
            if (now() - t.time > p.longSwipesMs) {
                if (!p.longSwipes) this.slideReset();
                else if (forward) this.slideToSnap(ratio >= p.longSwipesRatio ? k + 1 : k);
                else this.slideToSnap(ratio > 1 - p.longSwipesRatio ? k + 1 : k);
            } else if (!p.shortSwipes) {
                this.slideReset();
            } else {
                this.slideToSnap(forward ? k + 1 : k);
            }
        }

        releaseFree(t, pos) {
            const f = this.params.freeMode;
            const min = this.minPos();
            const max = Math.max(this.maxPos(), min);
            const free = (to, speed, ease) => this.go(to, this.indexAt(to), speed, true, false, ease || EASE_OUT);
            if (!this.looping && (pos < min || pos > max)) {
                free(clamp(pos, min, max));
                return;
            }
            const s = t.samples;
            const a = s[0];
            const b = s[s.length - 1];
            let v = 0;
            if (f.momentum && a && b && b.t > a.t && now() - b.t < 150) v = (b.p - a.p) / (b.t - a.t) / 2 * f.momentumVelocityRatio;
            if (abs(v) < f.minimumVelocity) v = 0;
            this.velocity = -v;
            if (!v) {
                if (f.sticky) this.slideToClosest();
                else {
                    this.updateActiveIndex();
                    this.updateSlidesClasses();
                }
                return;
            }
            let duration = 1000 * f.momentumRatio;
            let to = pos + v * duration;
            const bounce = 20 * abs(v) * f.momentumBounceRatio;
            if (!this.looping && (to > max || to < min)) {
                const edge = to > max ? max : min;
                const side = to > max ? 1 : -1;
                if (f.momentumBounce) {
                    const over = edge + side * Math.min(abs(to - edge), bounce);
                    duration = Math.max(Math.min(abs((over - pos) / v), duration), 120);
                    this.pos = edge;
                    this.updateProgress();
                    this.updateActiveIndex();
                    this.updateSlidesClasses();
                    this.move = { changed: false, direction: side > 0 ? 'next' : 'prev' };
                    this.moveRun = true;
                    this.transitionStart(true);
                    this.animate(over, duration, () => {
                        this.emit('momentumBounce');
                        this.animate(edge, this.params.speed, () => this.transitionEnd(true));
                    }, EASE_OUT);
                    return;
                }
                to = edge;
                duration = Math.max(Math.min(abs((to - pos) / v), duration), 120);
            } else if (f.sticky) {
                this.slideToSnap(this.snapNear(to), clamp(duration, this.params.speed, 1000), true, false, EASE_OUT);
                return;
            }
            free(to, duration);
        }

        toSlides(value) {
            const out = [];
            list(value).forEach((item) => {
                if (typeof item === 'string') out.push(...html(item));
                else if (item instanceof Element) out.push(item);
                else if (item && item.length) out.push(...Array.from(item));
            });
            return out;
        }

        changeSlides(fn, index) {
            this.finishNow();
            fn();
            if (this.params.loop) this.looping = false;
            this.collect();
            this.updateSize();
            this.updateSlides();
            const n = this.units.length;
            const target = clamp(index, 0, Math.max(n - 1, 0));
            this.activeIndex = target;
            this.realIndex = target;
            this.jumpTo(target);
            this.emit('update');
        }

        appendSlide(slides) {
            if (this.params.virtual.enabled) return this.virtual.appendSlide(slides);
            this.changeSlides(() => this.slidesEl.append(...this.toSlides(slides)), this.activeIndex);
        }

        prependSlide(slides) {
            if (this.params.virtual.enabled) return this.virtual.prependSlide(slides);
            const nodes = this.toSlides(slides);
            this.changeSlides(() => this.slidesEl.prepend(...nodes), this.activeIndex + nodes.length);
        }

        addSlide(index, slides) {
            const real = this.slides.filter((el) => !el.classList.contains(this.params.slideBlankClass));
            if (index <= 0) return this.prependSlide(slides);
            if (index >= real.length) return this.appendSlide(slides);
            const nodes = this.toSlides(slides);
            this.changeSlides(() => real[index].before(...nodes), this.activeIndex >= index ? this.activeIndex + nodes.length : this.activeIndex);
        }

        removeSlide(indexes) {
            if (this.params.virtual.enabled) return this.virtual.removeSlide(indexes);
            const all = list(indexes);
            const before = all.filter((i) => i < this.activeIndex && this.slides[i]).length;
            const nodes = all.map((i) => this.slides[i]).filter(Boolean);
            this.changeSlides(() => nodes.forEach((el) => el.remove()), this.activeIndex - before);
        }

        removeAllSlides() {
            if (this.params.virtual.enabled) return this.virtual.removeAllSlides();
            this.removeSlide(this.slides.map((_, i) => i));
        }

        destroy(deleteInstance, cleanStyles) {
            if (this.destroyed || !this.el) return null;
            this.emit('beforeDestroy');
            this.stopAnimation();
            clearTimeout(this.loadTimer);
            this.releaseTouch();
            this.detachEvents();
            this.emit('_destroy');
            this.initialized = false;
            if (cleanStyles !== false && this.wrapperEl) {
                const p = this.params;
                this.removeClasses();
                this.unsetGrabCursor();
                this.wrapperEl.removeAttribute('style');
                this.slides.forEach((slide) => {
                    slide.classList.remove(p.slideActiveClass, p.slideNextClass, p.slidePrevClass, p.slideVisibleClass, p.slideFullyVisibleClass);
                    ['width', 'height', 'marginLeft', 'marginRight', 'marginBottom', 'left', 'top', 'transform', 'opacity', 'zIndex', 'visibility', 'transformOrigin', 'gridRow', 'gridColumn']
                        .forEach((name) => { slide.style[name] = ''; });
                    slide.removeAttribute('data-swiper-slide-index');
                    slide.querySelectorAll('.swiper-slide-shadow').forEach((el) => el.remove());
                    ['sfUnit', 'sfShift', 'sfSide', 'sfDim', 'sfMargin', 'sfShadows'].forEach((name) => { delete slide[name]; });
                    if (slide.classList.contains(p.slideBlankClass)) slide.remove();
                });
            }
            this.emit('destroy');
            this.eventsListeners = {};
            this.eventsAnyListeners = [];
            this.hooks = {};
            this.destroyed = true;
            if (deleteInstance !== false) this.el.swiper = null;
            return null;
        }

        static extendDefaults(params) {
            merge(extended, params);
        }

        static get extendedDefaults() {
            return extended;
        }

        static get defaults() {
            return DEFAULTS;
        }

        static use(items) {
            list(items).forEach((item) => {
                if (typeof item === 'function' && !plugins.includes(item)) plugins.push(item);
            });
            return Slider;
        }

        static installModule(item) {
            Slider.use(item);
        }
    }

    function shadow(slide, side) {
        slide.sfShadows = slide.sfShadows || {};
        if (!slide.sfShadows[side]) {
            const el = make('div', 'swiper-slide-shadow' + (side ? ' swiper-slide-shadow-' + side : ''));
            slide.append(el);
            slide.sfShadows[side] = el;
        }
        return slide.sfShadows[side];
    }

    function sideShadows(s, slide, progress) {
        const h = s.isHorizontal();
        shadow(slide, h ? 'left' : 'top').style.opacity = String(Math.max(-progress, 0));
        shadow(slide, h ? 'right' : 'bottom').style.opacity = String(Math.max(progress, 0));
    }

    function stackOffset(s, unit, pos) {
        let t = -(unit.offset + unit.shift);
        if (s.params.centeredSlides && s.slidesGrid.length) t += s.size / 2 - unit.size / 2;
        if (!s.params.virtualTranslate) t += pos;
        return s.rtlTranslate ? -t : t;
    }

    function eachSlide(s, fn) {
        s.units.forEach((unit) => unit.els.forEach((slide) => fn(slide, unit)));
    }

    const cssLength = (v) => (typeof v === 'string' ? v : v + 'px');

    const EFFECTS = {
        fade: {
            stack: true, single: true,
            render(s, pos) {
                const e = s.params.fadeEffect;
                const mode = e.mode !== 'default' ? e.mode : e.crossFade ? 'cross-fade' : 'default';
                eachSlide(s, (slide, u) => {
                    const p = u.progress;
                    const t = stackOffset(s, u, pos);
                    let o = 1 + clamp(p, -1, 0);
                    if (mode === 'cross-fade') o = Math.max(1 - abs(p), 0);
                    if (mode === 'out-in') o = Math.max(1 - abs(p) * 2, 0);
                    if (p >= 1) o = mode === 'default' ? (p < 1.001 ? 1 : 0) : 0;
                    slide.style.opacity = String(o);
                    slide.style.transform = s.isHorizontal() ? 'translate3d(' + t + 'px, 0px, 0px)' : 'translate3d(0px, ' + t + 'px, 0px)';
                });
            }
        },
        coverflow: {
            is3d: true,
            render(s, pos) {
                const e = s.params.coverflowEffect;
                const h = s.isHorizontal();
                const center = pos + s.size / 2;
                eachSlide(s, (slide, u) => {
                    let m = (center - u.offset - u.shift - u.size / 2) / u.size;
                    m = typeof e.modifier === 'function' ? e.modifier(m) : m * e.modifier;
                    if (abs(m) < 0.001) m = 0;
                    const side = s.rtlTranslate ? -m : m;
                    let stretch = e.stretch;
                    if (typeof stretch === 'string' && stretch.includes('%')) stretch = parseFloat(stretch) / 100 * u.size;
                    const angle = e.rotate * side;
                    const shift = stretch * side;
                    const scale = 1 - (1 - e.scale) * abs(m);
                    slide.style.transform = 'translate3d(' + (h ? shift : 0) + 'px, ' + (h ? 0 : shift) + 'px, ' + -e.depth * abs(m) + 'px) '
                        + 'rotateX(' + (h ? 0 : -angle) + 'deg) rotateY(' + (h ? angle : 0) + 'deg) scale(' + scale + ')';
                    slide.style.zIndex = String(-abs(Math.round(m)) + 1);
                    if (e.slideShadows) sideShadows(s, slide, clamp(-side, -1, 1));
                });
            }
        },
        flip: {
            stack: true, single: true, is3d: true,
            render(s, pos) {
                const e = s.params.flipEffect;
                const h = s.isHorizontal();
                eachSlide(s, (slide, u) => {
                    const p = e.limitRotation ? clamp(u.progress, -1, 1) : u.progress;
                    const t = stackOffset(s, u, pos);
                    const angle = -180 * p * (s.rtlTranslate ? -1 : 1);
                    slide.style.zIndex = String(-abs(Math.round(u.progress)) + s.units.length);
                    slide.style.visibility = abs(u.progress) > 1.001 ? 'hidden' : '';
                    slide.style.transform = 'translate3d(' + (h ? t : 0) + 'px, ' + (h ? 0 : t) + 'px, 0px) rotateX(' + (h ? 0 : -angle) + 'deg) rotateY(' + (h ? angle : 0) + 'deg)';
                    if (e.slideShadows) sideShadows(s, slide, clamp(p, -1, 1));
                });
            }
        },
        cube: {
            stack: true, single: true, is3d: true,
            render(s, pos) {
                const e = s.params.cubeEffect;
                const h = s.isHorizontal();
                const sign = s.rtlTranslate ? -1 : 1;
                const half = s.size / 2;
                const turn = pos / (s.size || 1) * 90 * sign;
                eachSlide(s, (slide, u) => {
                    const t = stackOffset(s, u, pos);
                    const angle = (u.offset + u.shift) / (s.size || 1) * 90 * sign;
                    slide.style.visibility = abs(u.progress) > 1.001 ? 'hidden' : '';
                    slide.style.transform = 'translate3d(' + (h ? t : 0) + 'px, ' + (h ? 0 : t) + 'px, 0px) '
                        + (h ? 'rotateY(' + angle + 'deg)' : 'rotateX(' + -angle + 'deg)') + ' translateZ(' + half + 'px)';
                    if (e.slideShadows) sideShadows(s, slide, clamp(u.progress, -1, 1));
                });
                s.wrapperEl.style.transform = 'translateZ(' + -half + 'px) ' + (h ? 'rotateY(' + -turn + 'deg)' : 'rotateX(' + turn + 'deg)');
                if (e.shadow && h) {
                    let el = s.cubeShadow;
                    if (!el) {
                        el = s.cubeShadow = make('div', 'swiper-cube-shadow');
                        s.el.append(el);
                    }
                    el.style.transform = 'translate3d(0px, ' + (s.height / 2 + e.shadowOffset) + 'px, ' + -half + 'px) rotateX(90deg) rotateZ(' + turn + 'deg) scale(' + e.shadowScale + ')';
                }
            },
            destroy(s) {
                if (s.cubeShadow) s.cubeShadow.remove();
                s.cubeShadow = null;
            }
        },
        cards: {
            stack: true, is3d: true,
            render(s, pos) {
                const e = s.params.cardsEffect;
                const h = s.isHorizontal();
                const rtl = s.rtlTranslate ? -1 : 1;
                const dragged = !!(s.touch && s.touch.moved) || s.cardDrag;
                eachSlide(s, (slide, u) => {
                    const p = clamp(u.progress, -4, 4);
                    const a = abs(p);
                    const base = stackOffset(s, u, pos);
                    let rotate = e.rotate ? -e.perSlideRotate * p : 0;
                    let scale = 1;
                    let add = e.perSlideOffset - a * 0.75;
                    let lift = 0;
                    if (dragged && a > 0 && a < 1 && ((p > 0 && s.swipeDirection === 'next') || (p < 0 && s.swipeDirection === 'prev'))) {
                        const sub = Math.pow(1 - abs((a - 0.5) / 0.5), 0.5);
                        rotate += -28 * p * sub;
                        scale -= 0.5 * sub;
                        add += 96 * sub;
                        lift = -25 * sub * a;
                    }
                    const main = 'calc(' + base + 'px + ' + (p < 0 ? 1 : -1) * rtl * add * a + '%)';
                    const cross = lift + '%';
                    const k = 1 - (1 - scale) * a;
                    slide.style.zIndex = String(-abs(Math.round(u.progress)) + s.units.length);
                    slide.style.visibility = abs(u.progress) > 4.5 ? 'hidden' : '';
                    slide.style.transform = 'translate3d(' + (h ? main : cross) + ', ' + (h ? cross : main) + ', ' + -100 * a + 'px) rotateZ(' + rotate * rtl + 'deg) scale(' + k + ')';
                    if (e.slideShadows) shadow(slide, '').style.opacity = String(clamp((a - 0.5) / 0.5, 0, 1));
                });
            }
        },
        creative: {
            stack: true, is3d: true,
            render(s, pos) {
                const e = s.params.creativeEffect;
                const h = s.isHorizontal();
                eachSlide(s, (slide, u) => {
                    const p = clamp(u.progress, -e.limitProgress, e.limitProgress);
                    const data = Object.assign({ translate: [0, 0, 0], rotate: [0, 0, 0], scale: 1, opacity: 1 }, p < 0 ? e.next : p > 0 ? e.prev : null);
                    const k = abs(p) * e.progressMultiplier;
                    const base = stackOffset(s, u, pos);
                    const start = h ? [base, 0, 0] : [0, base, 0];
                    const t = start.map((v, i) => 'calc(' + v + 'px + (' + cssLength(data.translate[i] || 0) + ' * ' + k + '))');
                    const r = data.rotate.map((v) => v * k);
                    slide.style.zIndex = String(-abs(Math.round(u.progress)) + s.units.length);
                    slide.style.transformOrigin = p ? data.origin || '' : slide.style.transformOrigin;
                    slide.style.opacity = String(1 - (1 - data.opacity) * k);
                    slide.style.transform = 'translate3d(' + t.join(', ') + ') rotateX(' + r[0] + 'deg) rotateY(' + r[1] + 'deg) rotateZ(' + r[2] + 'deg) scale(' + (1 - (1 - data.scale) * k) + ')';
                    if (data.shadow || slide.sfShadows) {
                        shadow(slide, '').style.opacity = data.shadow ? String(clamp(e.shadowPerProgress ? abs(p) / e.limitProgress : abs(p), 0, 1)) : '0';
                    }
                });
                if (!e.perspective) s.el.style.perspective = 'none';
            }
        }
    };

    function find(s, value) {
        if (!value) return [];
        if (typeof value === 'string') {
            if (s.params.uniqueNavElements) {
                const own = s.el.querySelectorAll(value);
                if (own.length) return Array.from(own);
            }
            return Array.from(document.querySelectorAll(value));
        }
        if (value instanceof Element) return [value];
        return Array.from(value);
    }

    const one = (all) => (all.length > 1 ? all : all[0]);

    function navigation(s) {
        const api = (s.navigation = { nextEl: null, prevEl: null, init, destroy, update });
        let next = [];
        let prev = [];
        let undo = [];
        const icon = '<svg class="swiper-navigation-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" d="';

        function init() {
            destroy();
            const p = s.params.navigation;
            s.el.classList.toggle(p.navigationDisabledClass, p.enabled === false && !!(p.nextEl || p.prevEl));
            if (!p.enabled) return;
            next = find(s, p.nextEl);
            prev = find(s, p.prevEl);
            api.nextEl = one(next);
            api.prevEl = one(prev);
            const bind = (els, dir) => els.forEach((el) => {
                if (p.addIcons && !el.children.length && !el.textContent.trim()) {
                    el.innerHTML = icon + (dir > 0 ? 'm9 5 7 7-7 7' : 'm15 5-7 7 7 7') + '"/></svg>';
                }
                const click = (e) => {
                    e.preventDefault();
                    if (dir > 0) {
                        if (s.isEnd && !s.looping && !s.params.rewind) return;
                        s.slideNext();
                        s.emit('navigationNext');
                    } else {
                        if (s.isBeginning && !s.looping && !s.params.rewind) return;
                        s.slidePrev();
                        s.emit('navigationPrev');
                    }
                };
                el.addEventListener('click', click);
                undo.push(() => el.removeEventListener('click', click));
            });
            bind(next, 1);
            bind(prev, -1);
            update();
        }

        function destroy() {
            const p = s.params.navigation;
            undo.forEach((fn) => fn());
            undo = [];
            next.concat(prev).forEach((el) => {
                el.classList.remove(...words(p.disabledClass), p.hiddenClass, p.lockClass);
                if (el.tagName === 'BUTTON') el.disabled = false;
            });
            next = [];
            prev = [];
        }

        function update() {
            const p = s.params.navigation;
            const set = (els, off) => els.forEach((el) => {
                words(p.disabledClass).forEach((name) => el.classList.toggle(name, off));
                if (el.tagName === 'BUTTON') el.disabled = off;
                el.classList.toggle(p.lockClass, s.isLocked);
            });
            const free = s.looping || s.params.rewind;
            set(prev, !free && s.isBeginning || !s.enabled);
            set(next, !free && s.isEnd || !s.enabled);
        }

        s.hook('init', init);
        s.hook('_params', () => { if (s.initialized) init(); });
        s.hook('toEdge fromEdge lock unlock enable disable update resize', update);
        s.hook('_destroy', destroy);
        s.hook('click', (_, e) => {
            const p = s.params.navigation;
            if (!p.enabled || !p.hideOnClick || next.concat(prev).some((el) => el.contains(e.target))) return;
            const hidden = (next[0] || prev[0]) && (next[0] || prev[0]).classList.contains(p.hiddenClass);
            next.concat(prev).forEach((el) => el.classList.toggle(p.hiddenClass, !hidden));
            s.emit(hidden ? 'navigationShow' : 'navigationHide');
        });
    }

    function pagination(s) {
        const api = (s.pagination = { el: null, bullets: [], init, render, update, destroy });
        let els = [];
        let undo = [];
        let dynamic = 0;
        let previous = 0;

        const total = () => s.snapGrid.length;
        const current = () => clamp(s.snapIndex, 0, Math.max(total() - 1, 0));

        function init() {
            destroy();
            const p = s.params.pagination;
            s.el.classList.toggle(p.paginationDisabledClass, p.enabled === false && !!p.el);
            if (!p.enabled || !p.el) return;
            els = find(s, p.el);
            if (!els.length) return;
            api.el = one(els);
            els.forEach((el) => {
                el.classList.add(p.modifierClass + p.type, s.isHorizontal() ? p.horizontalClass : p.verticalClass);
                if (p.type === 'bullets' && p.dynamicBullets) el.classList.add(p.modifierClass + p.type + '-dynamic');
                if (p.type === 'progressbar' && p.progressbarOpposite) el.classList.add(p.progressbarOppositeClass);
                if (p.type === 'bullets' && p.clickable) {
                    el.classList.add(...words(p.clickableClass));
                    const click = (e) => {
                        const bullet = e.target.closest('.' + words(p.bulletClass).join('.'));
                        if (!bullet || !el.contains(bullet)) return;
                        e.preventDefault();
                        const index = Array.from(el.children).indexOf(bullet);
                        if (index >= 0 && index !== s.snapIndex) s.slideTo(s.snapUnits[index]);
                    };
                    el.addEventListener('click', click);
                    undo.push(() => el.removeEventListener('click', click));
                }
            });
            dynamic = 0;
            previous = 0;
            render();
            update();
        }

        function render() {
            const p = s.params.pagination;
            if (!p.enabled || !els.length) return;
            let markup = '';
            if (p.type === 'bullets') {
                for (let i = 0; i < total(); i++) {
                    markup += p.renderBullet ? p.renderBullet.call(s, i, p.bulletClass)
                        : '<' + p.bulletElement + (p.bulletElement === 'button' ? ' type="button"' : '') + ' class="' + p.bulletClass + '"></' + p.bulletElement + '>';
                }
            } else if (p.type === 'fraction') {
                markup = p.renderFraction ? p.renderFraction.call(s, p.currentClass, p.totalClass)
                    : '<span class="' + p.currentClass + '"></span> / <span class="' + p.totalClass + '"></span>';
            } else if (p.type === 'progressbar') {
                markup = p.renderProgressbar ? p.renderProgressbar.call(s, p.progressbarFillClass) : '<span class="' + p.progressbarFillClass + '"></span>';
            }
            els.forEach((el) => {
                if (p.type !== 'custom') el.innerHTML = markup || '';
            });
            api.bullets = p.type === 'bullets' ? els.reduce((all, el) => all.concat(Array.from(el.querySelectorAll('.' + words(p.bulletClass).join('.')))), []) : [];
            if (p.type !== 'custom') s.emit('paginationRender', els[0]);
        }

        function paintDynamic(el, bullets, index) {
            const p = s.params.pagination;
            if (!bullets.length) return;
            const h = s.isHorizontal();
            const cs = getComputedStyle(bullets[0]);
            const size = h ? bullets[0].offsetWidth + parseFloat(cs.marginLeft) + parseFloat(cs.marginRight)
                : bullets[0].offsetHeight + parseFloat(cs.marginTop) + parseFloat(cs.marginBottom);
            const main = p.dynamicMainBullets;
            const shown = Math.min(bullets.length, main + 4);
            el.style[h ? 'width' : 'height'] = size * (main + 4) + 'px';
            const first = Math.max(index - dynamic, 0);
            const last = first + Math.min(bullets.length, main) - 1;
            const middle = (first + last) / 2;
            const names = ['', '-next', '-next-next', '-prev', '-prev-prev', '-main'].map((x) => p.bulletActiveClass + x);
            const offset = (size * shown - size) / 2 - middle * size;
            const side = h ? (s.rtl ? 'right' : 'left') : 'top';
            bullets.forEach((bullet, i) => {
                bullet.classList.remove(...names);
                if (i === index) bullet.classList.add(names[0]);
                if (i >= first && i <= last) bullet.classList.add(names[5]);
                if (i === first - 1) bullet.classList.add(names[3]);
                if (i === first - 2) bullet.classList.add(names[4]);
                if (i === last + 1) bullet.classList.add(names[1]);
                if (i === last + 2) bullet.classList.add(names[2]);
                bullet.style[side] = offset + 'px';
            });
        }

        function update() {
            const p = s.params.pagination;
            if (!p.enabled || !els.length) return;
            const index = current();
            const count = total();
            if (p.type === 'bullets' && api.bullets.length !== count * els.length && !p.renderBullet) render();
            if (index !== previous && p.dynamicBullets) {
                dynamic = clamp(dynamic + index - previous, 0, p.dynamicMainBullets - 1);
            }
            previous = index;
            els.forEach((el) => {
                if (p.type === 'bullets') {
                    const bullets = Array.from(el.querySelectorAll('.' + words(p.bulletClass).join('.')));
                    if (p.dynamicBullets) paintDynamic(el, bullets, index);
                    else bullets.forEach((bullet, i) => words(p.bulletActiveClass).forEach((name) => bullet.classList.toggle(name, i === index)));
                } else if (p.type === 'fraction') {
                    el.querySelectorAll('.' + p.currentClass).forEach((node) => { node.textContent = p.formatFractionCurrent(index + 1); });
                    el.querySelectorAll('.' + p.totalClass).forEach((node) => { node.textContent = p.formatFractionTotal(count); });
                } else if (p.type === 'progressbar') {
                    const horizontal = s.isHorizontal() !== !!p.progressbarOpposite;
                    const part = (index + 1) / count;
                    el.querySelectorAll('.' + p.progressbarFillClass).forEach((node) => {
                        node.style.transform = 'translate3d(0, 0, 0) scaleX(' + (horizontal ? part : 1) + ') scaleY(' + (horizontal ? 1 : part) + ')';
                        node.style.transition = 'transform ' + s.params.speed + 'ms';
                    });
                } else if (p.type === 'custom' && p.renderCustom) {
                    el.innerHTML = p.renderCustom(s, index + 1, count);
                    s.emit('paginationRender', el);
                }
                el.classList.toggle(p.lockClass, s.isLocked);
            });
            s.emit('paginationUpdate', els[0]);
        }

        function destroy() {
            const p = s.params.pagination;
            undo.forEach((fn) => fn());
            undo = [];
            els.forEach((el) => {
                ['bullets', 'fraction', 'progressbar', 'custom'].forEach((type) => el.classList.remove(p.modifierClass + type, p.modifierClass + type + '-dynamic'));
                el.classList.remove(p.hiddenClass, p.horizontalClass, p.verticalClass, p.lockClass, p.progressbarOppositeClass, ...words(p.clickableClass));
                el.style.width = el.style.height = '';
                el.innerHTML = '';
            });
            els = [];
            api.bullets = [];
        }

        s.hook('init', init);
        s.hook('_params', () => { if (s.initialized) init(); });
        s.hook('snapIndexChange activeIndexChange lock unlock', () => { if (s.initialized) update(); });
        s.hook('snapGridLengthChange', () => {
            if (!s.initialized) return;
            render();
            update();
        });
        s.hook('_destroy', destroy);
        s.hook('click', (_, e) => {
            const p = s.params.pagination;
            if (!p.enabled || !p.hideOnClick || !els.length || els.some((el) => el.contains(e.target))) return;
            const hidden = els[0].classList.contains(p.hiddenClass);
            els.forEach((el) => el.classList.toggle(p.hiddenClass, !hidden));
            s.emit(hidden ? 'paginationShow' : 'paginationHide');
        });
    }

    function scrollbar(s) {
        const api = (s.scrollbar = { el: null, dragEl: null, init, destroy, updateSize, setTranslate });
        let undo = [];
        let track = 0;
        let drag = 0;
        let timer = null;
        let held = null;
        const axis = (e) => (s.isHorizontal() ? e.clientX : e.clientY);

        function init() {
            destroy();
            const p = s.params.scrollbar;
            s.el.classList.toggle(p.scrollbarDisabledClass, p.enabled === false && !!p.el);
            if (!p.enabled || !p.el) return;
            const el = find(s, p.el)[0];
            if (!el) return;
            api.el = el;
            el.classList.add(s.isHorizontal() ? p.horizontalClass : p.verticalClass);
            api.dragEl = el.querySelector('.' + p.dragClass);
            if (!api.dragEl) {
                api.dragEl = make('div', p.dragClass);
                el.append(api.dragEl);
            }
            if (p.draggable) {
                el.classList.add('swiper-scrollbar-cursor-drag');
                el.addEventListener('pointerdown', down);
                undo.push(() => el.removeEventListener('pointerdown', down));
            }
            if (p.hide) el.style.opacity = '0';
            updateSize();
            setTranslate();
        }

        function updateSize() {
            const p = s.params.scrollbar;
            if (!api.el) return;
            const h = s.isHorizontal();
            api.dragEl.style.width = api.dragEl.style.height = '';
            track = h ? api.el.offsetWidth : api.el.offsetHeight;
            const range = s.looping ? s.total : s.maxPos() - s.minPos() + s.size;
            drag = p.dragSize === 'auto' ? Math.max(track * Math.min(s.size / (range || 1), 1), 8) : parseInt(p.dragSize, 10);
            api.dragEl.style[h ? 'width' : 'height'] = drag + 'px';
            api.el.classList.toggle(p.lockClass, s.isLocked || !s.enabled);
        }

        function setTranslate() {
            if (!api.el) return;
            const h = s.isHorizontal();
            let at = (track - drag) * s.progressAt(s.rendered);
            let size = drag;
            if (at < 0) {
                size = drag + at;
                at = 0;
            } else if (at + drag > track) {
                size = track - at;
            }
            const sign = s.rtlTranslate ? -1 : 1;
            api.dragEl.style.transform = h ? 'translate3d(' + at * sign + 'px, 0, 0)' : 'translate3d(0, ' + at + 'px, 0)';
            api.dragEl.style[h ? 'width' : 'height'] = Math.max(size, 0) + 'px';
            if (s.params.scrollbar.hide && s.initialized) {
                show();
                clearTimeout(timer);
                timer = setTimeout(() => { if (api.el && !held) api.el.style.opacity = '0'; }, 1000);
            }
        }

        function show() {
            if (api.el) api.el.style.opacity = '1';
        }

        function follow(e) {
            const r = api.el.getBoundingClientRect();
            const at = axis(e) - (s.isHorizontal() ? r.left : r.top) - held.grip;
            let ratio = clamp(at / (track - drag || 1), 0, 1);
            if (s.rtlTranslate) ratio = 1 - ratio;
            const pos = s.looping ? s.minPos() + s.total * Math.min(ratio, 0.9999) : s.minPos() + (s.maxPos() - s.minPos()) * ratio;
            s.stopAnimation();
            s.animating = false;
            s.pos = pos;
            s.updateProgress();
            s.updateActiveIndex();
            s.updateSlidesClasses();
            s.render(pos);
        }

        function down(e) {
            if (!s.enabled || s.isLocked || held) return;
            e.preventDefault();
            e.stopPropagation();
            const r = api.dragEl.getBoundingClientRect();
            const start = s.isHorizontal() ? r.left : r.top;
            held = { id: e.pointerId, grip: e.target === api.dragEl ? axis(e) - start : drag / 2 };
            show();
            follow(e);
            const move = (ev) => {
                if (ev.pointerId !== held.id) return;
                ev.preventDefault();
                follow(ev);
                s.emit('scrollbarDragMove', ev);
            };
            const up = (ev) => {
                if (ev.pointerId !== held.id) return;
                held = null;
                document.removeEventListener('pointermove', move);
                document.removeEventListener('pointerup', up);
                document.removeEventListener('pointercancel', up);
                s.emit('scrollbarDragEnd', ev);
                if (s.params.scrollbar.snapOnRelease) s.slideToClosest();
            };
            document.addEventListener('pointermove', move);
            document.addEventListener('pointerup', up);
            document.addEventListener('pointercancel', up);
            s.emit('scrollbarDragStart', e);
        }

        function destroy() {
            const p = s.params.scrollbar;
            undo.forEach((fn) => fn());
            undo = [];
            clearTimeout(timer);
            if (api.el) api.el.classList.remove(p.horizontalClass, p.verticalClass, p.lockClass, 'swiper-scrollbar-cursor-drag');
            if (api.dragEl) api.dragEl.remove();
            api.el = api.dragEl = null;
        }

        s.hook('init', init);
        s.hook('_params', () => { if (s.initialized) init(); });
        s.hook('slidesUpdated lock unlock enable disable', updateSize);
        s.hook('_render', setTranslate);
        s.hook('_destroy', destroy);
    }

    function autoplay(s) {
        const api = (s.autoplay = { running: false, paused: false, timeLeft: 0, start, stop, pause, resume });
        let timer = null;
        let frame = null;
        let started = 0;
        let delay = 0;
        let left = 0;
        let auto = false;
        let hover = null;

        function slideDelay() {
            const unit = s.units[s.activeIndex];
            const el = unit && unit.els[0];
            const own = el && parseInt(el.getAttribute('data-swiper-autoplay'), 10);
            return isFinite(own) && own > 0 ? own : s.params.autoplay.delay;
        }

        function clear() {
            clearTimeout(timer);
            cancelAnimationFrame(frame);
            timer = null;
        }

        function tick() {
            if (!api.running || api.paused || !timer) return;
            api.timeLeft = Math.max(left - (now() - started), 0);
            s.emit('autoplayTimeLeft', api.timeLeft, delay ? api.timeLeft / delay : 0);
            frame = requestAnimationFrame(tick);
        }

        function schedule(rest) {
            clear();
            if (!api.running || api.paused || s.destroyed) return;
            delay = slideDelay();
            left = rest === undefined ? delay : rest;
            started = now();
            timer = setTimeout(proceed, left);
            tick();
        }

        function proceed() {
            timer = null;
            if (s.destroyed || !api.running) return;
            const p = s.params.autoplay;
            const back = p.reverseDirection;
            const edge = !s.looping && (back ? s.isBeginning : s.isEnd);
            if (edge && p.stopOnLastSlide) {
                stop();
                return;
            }
            auto = true;
            if (edge) s.slideTo(back ? s.units.length - 1 : 0, s.params.speed, true, true);
            else if (back) s.slidePrev(s.params.speed, true, true);
            else s.slideNext(s.params.speed, true, true);
            auto = false;
            s.emit('autoplay');
            if (!p.waitForTransition || !s.animating) schedule();
        }

        function start() {
            if (api.running) return false;
            api.running = true;
            api.paused = false;
            s.emit('autoplayStart');
            schedule();
            return true;
        }

        function stop() {
            if (!api.running) return false;
            api.running = false;
            api.paused = false;
            clear();
            s.emit('autoplayStop');
            return true;
        }

        function pause() {
            if (!api.running || api.paused) return;
            left = timer ? Math.max(left - (now() - started), 0) : slideDelay();
            api.paused = true;
            clear();
            s.emit('autoplayPause');
        }

        function resume() {
            if (!api.running || !api.paused || document.hidden) return;
            api.paused = false;
            schedule(left || undefined);
            s.emit('autoplayResume');
        }

        function visibility() {
            if (document.hidden) {
                if (api.running && !api.paused) {
                    pause();
                    api.byTab = true;
                }
            } else if (api.byTab) {
                api.byTab = false;
                resume();
            }
        }

        s.hook('init', () => {
            document.addEventListener('visibilitychange', visibility);
            hover = [
                (e) => { if (e.pointerType === 'mouse' && s.params.autoplay.pauseOnMouseEnter) pause(); },
                (e) => { if (e.pointerType === 'mouse' && s.params.autoplay.pauseOnMouseEnter && !s.touch) resume(); }
            ];
            s.el.addEventListener('pointerenter', hover[0]);
            s.el.addEventListener('pointerleave', hover[1]);
            if (s.params.autoplay.enabled) start();
        });
        s.hook('_params', () => {
            if (!s.initialized) return;
            if (s.params.autoplay.enabled) start();
            else stop();
        });
        s.hook('beforeTransitionStart', (_, speed, internal) => {
            if (!api.running || auto || internal) return;
            if (s.params.autoplay.disableOnInteraction) stop();
        });
        s.hook('sliderFirstMove', () => {
            if (!api.running) return;
            if (s.params.autoplay.disableOnInteraction) stop();
            else {
                pause();
                api.byTouch = true;
            }
        });
        s.hook('transitionEnd touchEnd', () => {
            if (!api.running) return;
            if (api.byTouch && !s.touch) {
                if (s.animating) return;
                api.byTouch = false;
                left = 0;
                resume();
            } else if (!api.paused) {
                schedule();
            }
        });
        s.hook('disable', () => { if (api.running) { pause(); api.byDisable = true; } });
        s.hook('enable', () => { if (api.byDisable) { api.byDisable = false; resume(); } });
        s.hook('_destroy', () => {
            stop();
            document.removeEventListener('visibilitychange', visibility);
            if (hover) {
                s.el.removeEventListener('pointerenter', hover[0]);
                s.el.removeEventListener('pointerleave', hover[1]);
            }
        });
    }

    function keyboard(s) {
        const api = (s.keyboard = { enabled: false, enable, disable });

        function visible() {
            const r = s.el.getBoundingClientRect();
            return r.width > 0 && r.bottom > 0 && r.right > 0 && r.top < global.innerHeight && r.left < global.innerWidth;
        }

        function handle(e) {
            if (!s.enabled || e.defaultPrevented || e.shiftKey || e.altKey || e.ctrlKey || e.metaKey) return;
            const p = s.params.keyboard;
            const code = e.keyCode;
            const h = s.isHorizontal();
            const page = p.pageUpDown && (code === 33 || code === 34);
            const arrow = h ? code === 37 || code === 39 : code === 38 || code === 40;
            const target = document.activeElement;
            if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;
            if (page || arrow) {
                if (p.onlyInViewport && !visible()) return;
                const back = page ? code === 33 : h ? (code === 37) !== s.rtl : code === 38;
                if (!s.looping && !s.params.rewind && s.isLocked) return;
                e.preventDefault();
                if (back) s.slidePrev(p.speed);
                else s.slideNext(p.speed);
            }
            s.emit('keyPress', code);
        }

        function enable() {
            if (api.enabled) return;
            document.addEventListener('keydown', handle);
            api.enabled = true;
        }

        function disable() {
            if (!api.enabled) return;
            document.removeEventListener('keydown', handle);
            api.enabled = false;
        }

        const sync = () => (s.params.keyboard.enabled ? enable() : disable());
        s.hook('init', sync);
        s.hook('_params', () => { if (s.initialized) sync(); });
        s.hook('_destroy', disable);
    }

    function mousewheel(s) {
        const api = (s.mousewheel = { enabled: false, enable, disable });
        let target = null;
        let last = null;
        let lastSlide = 0;
        let timer = null;

        function handle(e) {
            const p = s.params.mousewheel;
            if (!s.enabled || e.target.closest('.' + p.noMousewheelClass)) return;
            const unit = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? 800 : 1;
            let x = e.deltaX * unit;
            let y = e.deltaY * unit;
            if (e.shiftKey && !x) {
                x = y;
                y = 0;
            }
            const h = s.isHorizontal();
            let delta;
            if (p.forceToAxis) {
                if (h ? abs(x) <= abs(y) : abs(y) <= abs(x)) return;
                delta = h ? x * (s.rtlTranslate ? -1 : 1) : y;
            } else {
                delta = abs(x) > abs(y) ? x * (s.rtlTranslate ? -1 : 1) : y;
            }
            if (!delta) return;
            if (p.invert) delta = -delta;
            const forward = delta > 0;
            const edge = !s.looping && !s.params.rewind && (forward ? s.isEnd : s.isBeginning);
            if (edge && p.releaseOnEdges) return;
            if (s.isLocked) return;
            e.preventDefault();
            if (s.params.nested) e.stopPropagation();
            const time = now();
            if (s.params.freeMode.enabled) {
                s.stopAnimation();
                s.animating = false;
                let pos = s.rendered + delta * p.sensitivity;
                if (!s.looping) pos = clamp(pos, s.minPos(), s.maxPos());
                s.pos = pos;
                if (s.looping) s.normalize();
                s.updateProgress();
                s.updateActiveIndex();
                s.updateSlidesClasses();
                s.render(s.pos);
                s.emit('scroll', e);
                if (s.params.freeMode.sticky) {
                    clearTimeout(timer);
                    timer = setTimeout(() => { if (!s.destroyed) s.slideToClosest(s.params.speed, true); }, 200);
                }
                if (s.params.autoplay.enabled && s.params.autoplay.disableOnInteraction) s.autoplay.stop();
                return;
            }
            const size = abs(delta) * p.sensitivity;
            const prev = last;
            last = { time, size, forward };
            const fresh = !prev || prev.forward !== forward || size > prev.size || time - prev.time > 150;
            if (!fresh) return;
            if (p.thresholdDelta && size < p.thresholdDelta) return;
            if (p.thresholdTime && time - lastSlide < p.thresholdTime) return;
            if (s.animating && prev && time - lastSlide < Math.min(s.params.speed, 300)) return;
            if (!edge) {
                if (forward) s.slideNext();
                else s.slidePrev();
                lastSlide = time;
            }
            s.emit('scroll', e);
        }

        function enable() {
            if (api.enabled) return false;
            const t = s.params.mousewheel.eventsTarget;
            target = t === 'container' ? s.el : t === 'wrapper' ? s.wrapperEl : typeof t === 'string' ? document.querySelector(t) : t;
            if (!target || s.params.cssMode) return false;
            target.addEventListener('wheel', handle, { passive: false });
            api.enabled = true;
            return true;
        }

        function disable() {
            if (!api.enabled) return false;
            target.removeEventListener('wheel', handle, { passive: false });
            clearTimeout(timer);
            api.enabled = false;
            return true;
        }

        const sync = () => (s.params.mousewheel.enabled ? enable() : disable());
        s.hook('init', sync);
        s.hook('_params', () => { if (s.initialized) sync(); });
        s.hook('_destroy', disable);
    }

    function parallax(s) {
        const selector = ['', '-x', '-y', '-opacity', '-scale', '-rotate'].map((x) => '[data-swiper-parallax' + x + ']').join(',');
        const get = (el, name) => el.getAttribute('data-swiper-parallax' + name);

        function apply(el, progress) {
            const sign = s.rtl ? -1 : 1;
            const main = get(el, '') || '0';
            let x = get(el, '-x');
            let y = get(el, '-y');
            if (x === null && y === null) {
                x = s.isHorizontal() ? main : '0';
                y = s.isHorizontal() ? '0' : main;
            }
            const value = (v, k) => parseFloat(v || 0) * progress * k + (String(v).includes('%') ? '%' : 'px');
            const mix = (v) => v - (v - 1) * (1 - abs(progress));
            let transform = 'translate3d(' + value(x, sign) + ', ' + value(y, 1) + ', 0px)';
            const scale = get(el, '-scale');
            const rotate = get(el, '-rotate');
            const opacity = get(el, '-opacity');
            if (scale !== null) transform += ' scale(' + mix(parseFloat(scale)) + ')';
            if (rotate !== null) transform += ' rotate(' + parseFloat(rotate) * progress + 'deg)';
            if (opacity !== null) el.style.opacity = String(mix(parseFloat(opacity)));
            el.style.transform = transform;
        }

        function run(pos, timed) {
            if (!s.params.parallax.enabled) return;
            const each = (el, progress) => {
                const own = get(el, '-duration');
                if (own !== null && s.animating && !timed) return;
                if (timed && own === null) return;
                el.style.transition = own !== null && timed ? 'transform ' + own + 'ms, opacity ' + own + 'ms' : s.animating ? el.style.transition : '';
                apply(el, progress);
            };
            const total = s.progressAt(pos);
            Array.from(s.el.children).filter((el) => el !== s.wrapperEl).forEach((child) => {
                (child.matches(selector) ? [child] : []).concat(Array.from(child.querySelectorAll(selector))).forEach((el) => each(el, total));
            });
            eachSlide(s, (slide, u) => {
                const progress = clamp(s.unitProgress(u, pos), -1, 1);
                slide.querySelectorAll(selector).forEach((el) => each(el, progress));
            });
        }

        s.hook('_render', (_, pos) => run(pos, false));
        s.hook('transitionStart', () => run(s.pos, true));
    }

    function thumbs(s) {
        const api = (s.thumbs = { swiper: null, init, update });

        function init() {
            const p = s.params.thumbs;
            let t = p.swiper;
            if (!p.enabled || !t) return false;
            if (typeof t === 'string' || t instanceof Element) {
                const el = typeof t === 'string' ? document.querySelector(t) : t;
                if (!el) return false;
                if (!el.swiper) {
                    const wait = () => {
                        if (el.swiper) init();
                        else if (!s.destroyed) requestAnimationFrame(wait);
                    };
                    requestAnimationFrame(wait);
                    return false;
                }
                t = el.swiper;
            } else if (isPlain(t)) {
                t = new Slider(Object.assign({}, t, { watchSlidesProgress: true, slideToClickedSlide: false }));
            }
            if (!t || t.destroyed || !t.el) return false;
            t.params.watchSlidesProgress = true;
            t.params.slideToClickedSlide = false;
            api.swiper = t;
            t.el.classList.add(p.thumbsContainerClass);
            t.on('tap', click);
            update(true);
            return true;
        }

        function click() {
            const t = api.swiper;
            if (!t || t.destroyed || t.clickedIndex === undefined || s.destroyed) return;
            const rows = t.params.grid.rows > 1 && t.clickedSlide ? t.slides.indexOf(t.clickedSlide) : t.clickedIndex;
            s.slideTo(rows);
        }

        function update(initial) {
            const t = api.swiper;
            const p = s.params.thumbs;
            if (!t || t.destroyed || !t.initialized) return;
            const n = t.slides.length;
            const count = p.multipleActiveThumbs && typeof s.params.slidesPerView === 'number' ? Math.max(Math.floor(s.params.slidesPerView), 1) : p.multipleActiveThumbs && s.params.slidesPerView === 'auto' ? s.slidesPerViewDynamic() : 1;
            const active = new Set();
            for (let i = 0; i < count; i++) active.add(s.looping ? mod(s.realIndex + i, s.units.length) : s.realIndex + i);
            t.slides.forEach((slide, i) => {
                const index = t.params.virtual.enabled ? t.getSlideIndex(slide) : i;
                slide.classList.toggle(p.slideThumbActiveClass, active.has(index));
            });
            if (initial === 'classes' || !n) return;
            const rows = Math.max(t.params.grid.rows || 1, 1);
            const target = Math.floor(s.realIndex / rows);
            const unit = t.units[target];
            if (!unit) return;
            const speed = initial === true ? 0 : s.params.speed;
            const offset = p.autoScrollOffset;
            const forward = s.previousIndex === undefined || s.activeIndex > s.previousIndex;
            if (t.params.centeredSlides || t.looping) {
                t.slideTo(target, speed, false, true);
                return;
            }
            const guard = t.units[clamp(target + (forward ? offset : -offset), 0, t.units.length - 1)];
            const start = Math.min(guard.offset, unit.offset);
            const end = Math.max(guard.offset + guard.size, unit.offset + unit.size);
            if (start < t.pos - 1) t.slideTo(Math.min(guard.index, unit.index), speed, false, true);
            else if (end > t.pos + t.size + 1) {
                const k = t.snapGrid.findIndex((pos) => pos + t.size >= end - 1);
                t.slideToSnap(k === -1 ? t.snapGrid.length - 1 : k, speed, false, true);
            }
        }

        s.hook('beforeInit', () => { const t = s.params.thumbs.swiper; if (t && t.params) t.params.watchSlidesProgress = true; });
        s.hook('init', init);
        s.hook('activeIndexChange', () => update());
        s.hook('update resize', () => update('classes'));
        s.hook('_destroy', () => {
            const t = api.swiper;
            if (t && !t.destroyed) {
                t.off('tap', click);
                if (isPlain(s.params.thumbs.swiper)) t.destroy();
            }
        });
    }

    function zoom(s) {
        const api = (s.zoom = { enabled: false, in: zoomIn, out: zoomOut, toggle, enable, disable });
        const points = new Map();
        let down = null;
        let undo = [];
        const inner = (box) => box && (box.querySelector('.swiper-zoom-target') || box.querySelector('picture img, picture, img, svg, canvas'));

        const zoomer = new Zoomer({
            max(target) {
                const p = s.params.zoom;
                const box = target.closest('.' + p.containerClass);
                const own = box && parseFloat(box.getAttribute('data-swiper-zoom'));
                if (p.limitToOriginalSize && target.naturalWidth && target.offsetWidth) return Math.max(target.naturalWidth / target.offsetWidth, 1);
                return own || p.maxRatio;
            },
            min: () => s.params.zoom.minRatio,
            duration: () => s.params.speed,
            onBegin(target) {
                const slide = target.closest('.' + s.params.slideClass);
                if (slide) slide.classList.add(s.params.zoom.zoomedSlideClass);
                s.el.classList.add('swiper-zoomed');
            },
            onEnd(target) {
                const slide = target.closest('.' + s.params.slideClass);
                if (slide) slide.classList.remove(s.params.zoom.zoomedSlideClass);
                s.el.classList.remove('swiper-zoomed');
            },
            onChange(scale, target) {
                s.emit('zoomChange', scale, target, target.closest('.' + s.params.slideClass));
            }
        });
        api.zoomer = zoomer;
        Object.defineProperty(api, 'scale', { get: () => zoomer.scale });

        function pick(node) {
            const p = s.params.zoom;
            let box = node && node.closest ? node.closest('.' + p.containerClass) : null;
            if (node && node.closest && (!box || !s.el.contains(box))) return null;
            if (!box) {
                const unit = s.units[s.activeIndex];
                box = unit && unit.els.map((el) => el.querySelector('.' + p.containerClass)).find(Boolean);
            }
            const target = inner(box);
            return target ? { box, target } : null;
        }

        function zoomIn(value) {
            const event = value && value.target ? value : null;
            const found = pick(event ? event.target : null);
            if (!found) return;
            const ratio = typeof value === 'number' ? value : zoomer.limits(found.target).max;
            zoomer.to(found.target, found.box, ratio, event ? event.clientX : undefined, event ? event.clientY : undefined, true);
        }

        function zoomOut() {
            const z = zoomer.state;
            const min = s.params.zoom.minRatio;
            if (min < 1) {
                const found = z ? { box: z.area, target: z.target } : pick(null);
                if (found) zoomer.to(found.target, found.box, min, undefined, undefined, true);
            } else {
                zoomer.reset(true);
            }
        }

        function toggle(e) {
            if (zoomer.state && zoomer.scale > 1) zoomer.reset(true);
            else zoomIn(e);
        }

        const pair = () => Array.from(points.values()).slice(0, 2);

        function onDown(e) {
            if (e.pointerType === 'mouse' && e.button !== 0) return;
            const found = pick(e.target);
            if (!found) return;
            points.set(e.pointerId, { x: e.clientX, y: e.clientY });
            if (points.size === 1) {
                down = { id: e.pointerId, x: e.clientX, y: e.clientY, mode: null, found };
                zoomer.stop();
            } else if (points.size === 2 && down) {
                s.cancelTouch();
                const [a, b] = pair();
                if (zoomer.startPinch(down.found.target, down.found.box, a, b)) down.mode = 'pinch';
            }
        }

        function onMove(e) {
            const point = points.get(e.pointerId);
            if (!point) {
                const z = zoomer.state;
                if (z && s.params.zoom.panOnMouseMove && e.pointerType === 'mouse' && z.area.contains(e.target)) {
                    const r = z.area.getBoundingClientRect();
                    const b = zoomer.bounds();
                    z.x = b.x[1] + (b.x[0] - b.x[1]) * clamp((e.clientX - r.left) / r.width, 0, 1);
                    z.y = b.y[1] + (b.y[0] - b.y[1]) * clamp((e.clientY - r.top) / r.height, 0, 1);
                    zoomer.apply(false);
                }
                return;
            }
            point.x = e.clientX;
            point.y = e.clientY;
            if (!down) return;
            if (down.mode === 'pinch') {
                e.preventDefault();
                if (points.size > 1) zoomer.movePinch(...pair());
                return;
            }
            const dx = e.clientX - down.x;
            const dy = e.clientY - down.y;
            if (!down.mode && zoomer.state && Math.hypot(dx, dy) >= 5 && !(s.touch && s.touch.moved)) {
                down.mode = 'pan';
                s.allowClick = false;
                zoomer.startPan();
            }
            if (down.mode === 'pan') {
                e.preventDefault();
                zoomer.movePan(dx, dy);
            }
        }

        function onUp(e) {
            if (!points.delete(e.pointerId) || !down) return;
            const mode = down.mode;
            if (mode === 'pinch') zoomer.endPinch();
            if (mode === 'pan') zoomer.endPan();
            if (mode) setTimeout(() => { s.allowClick = true; }, 0);
            if (mode || !points.size) down = null;
            if (!down) points.clear();
        }

        function onWheel(e) {
            if (!s.params.zoom.wheel) return;
            const found = pick(e.target);
            if (!found) return;
            e.preventDefault();
            e.stopPropagation();
            zoomer.to(found.target, found.box, zoomer.scale * zoomer.wheelFactor(e), e.clientX, e.clientY, false);
        }

        s.zoomHolds = (dx, dy) => {
            const z = zoomer.state;
            if (!api.enabled || !z || zoomer.scale <= 1) return false;
            const h = s.isHorizontal();
            const b = h ? zoomer.bounds().x : zoomer.bounds().y;
            const at = h ? z.x : z.y;
            const d = h ? dx : dy;
            return !((d > 0 && at >= b[1] - 1) || (d < 0 && at <= b[0] + 1));
        };

        function enable() {
            if (api.enabled) return;
            api.enabled = true;
            const add = (target, name, fn, options) => {
                target.addEventListener(name, fn, options);
                undo.push(() => target.removeEventListener(name, fn, options));
            };
            add(s.el, 'pointerdown', onDown);
            add(document, 'pointermove', onMove, { passive: false });
            add(document, 'pointerup', onUp);
            add(document, 'pointercancel', onUp);
            add(s.el, 'wheel', onWheel, { passive: false });
        }

        function disable() {
            if (!api.enabled) return;
            api.enabled = false;
            undo.forEach((fn) => fn());
            undo = [];
            points.clear();
            down = null;
            zoomer.reset(false);
        }

        const sync = () => (s.params.zoom.enabled ? enable() : disable());
        s.hook('init', sync);
        s.hook('_params', () => { if (s.initialized) sync(); });
        s.hook('doubleTap', (_, e) => { if (api.enabled && s.params.zoom.toggle) toggle(e); });
        s.hook('activeIndexChange', () => zoomer.reset(false));
        s.hook('resize', () => zoomer.reset(false));
        s.hook('_destroy', disable);
    }

    function virtual(s) {
        const api = (s.virtual = { cache: {}, from: undefined, to: undefined, slides: [], appendSlide, prependSlide, removeSlide, removeAllSlides, update });
        const nodes = new Map();
        const on = () => s.params.virtual.enabled;

        function make_(item, index) {
            const p = s.params.virtual;
            if (p.cache && api.cache[index]) return api.cache[index];
            let el;
            if (p.renderSlide) {
                el = p.renderSlide.call(s, item, index);
                if (typeof el === 'string') el = html(el)[0];
            } else if (item instanceof Element) {
                el = item;
            } else {
                el = make('div', s.params.slideClass);
                el.innerHTML = String(item);
            }
            el.setAttribute('data-swiper-slide-index', index);
            if (p.cache) api.cache[index] = el;
            return el;
        }

        function windowAt(pos) {
            const p = s.params.virtual;
            const pitch = s.unitSize + s.gap || 1;
            const n = s.units.length;
            const first = Math.floor((pos + 0.5) / pitch) - 1 - p.addSlidesBefore;
            const last = Math.ceil((pos + s.size - 0.5) / pitch) + p.addSlidesAfter;
            const out = [];
            for (let i = first; i <= last; i++) {
                if (s.looping) {
                    if (out.length < n) out.push(i);
                } else if (i >= 0 && i < n) {
                    out.push(i);
                }
            }
            return out;
        }

        function draw(pos, force) {
            if (!on()) return;
            const p = s.params.virtual;
            const n = s.units.length;
            const pitch = s.unitSize + s.gap;
            const range = windowAt(pos);
            const key = range[0] + ':' + range[range.length - 1] + ':' + n + ':' + s.unitSize;
            if (key === api.key && !force) return;
            api.key = key;
            api.from = range.length ? mod(range[0], n) : 0;
            api.to = range.length ? mod(range[range.length - 1], n) : 0;
            if (p.renderExternal) {
                p.renderExternal.call(s, { offset: (range[0] || 0) * pitch, from: api.from, to: api.to, slides: range.map((i) => p.slides[mod(i, n)]) });
                if (p.renderExternalUpdate) {
                    s.slides = Array.from(s.slidesEl.children).filter((el) => el.classList.contains(s.params.slideClass));
                    link(range, pitch, n);
                }
                s.emit('virtualUpdate');
                return;
            }
            const keep = new Set(range.map((i) => mod(i, n)));
            nodes.forEach((el, index) => {
                if (!keep.has(index) || force) {
                    el.remove();
                    nodes.delete(index);
                }
            });
            s.slides = range.map((i) => {
                const index = mod(i, n);
                let el = nodes.get(index);
                if (!el) {
                    el = make_(p.slides[index], index);
                    nodes.set(index, el);
                }
                return el;
            });
            s.slides.forEach((el, i) => {
                if (s.slidesEl.children[i] !== el) s.slidesEl.insertBefore(el, s.slidesEl.children[i] || null);
            });
            link(range, pitch, n);
            s.updateSlidesClasses();
            s.emit('virtualUpdate');
        }

        function link(range, pitch, n) {
            s.units.forEach((u) => { u.els = []; });
            s.slides.forEach((el, i) => {
                const unit = s.units[mod(range[i], n)];
                if (!unit) return;
                unit.els = [el];
                unit.shift = (range[i] - unit.index) * pitch;
                el.sfUnit = unit;
                s.dress(el);
                el.sfShift = undefined;
                s.place(el, (range[i] - i) * pitch);
            });
        }

        function update(force) {
            if (!on()) return;
            api.slides = s.params.virtual.slides;
            s.updateSlides();
            if (s.initialized) {
                api.key = null;
                s.jumpTo(clamp(s.activeIndex, 0, Math.max(s.units.length - 1, 0)));
            }
            draw(s.pos, force);
        }

        function reindex() {
            api.cache = {};
            update(true);
        }

        function appendSlide(slides) {
            s.params.virtual.slides.push(...list(slides));
            reindex();
        }

        function prependSlide(slides) {
            const items = list(slides);
            s.params.virtual.slides.unshift(...items);
            s.activeIndex += items.length;
            s.realIndex = s.activeIndex;
            reindex();
        }

        function removeSlide(indexes) {
            const all = list(indexes).slice().sort((a, b) => b - a);
            all.forEach((i) => {
                s.params.virtual.slides.splice(i, 1);
                if (i < s.activeIndex) s.activeIndex -= 1;
            });
            s.realIndex = s.activeIndex;
            reindex();
        }

        function removeAllSlides() {
            s.params.virtual.slides = [];
            s.activeIndex = s.realIndex = 0;
            reindex();
        }

        s.hook('beforeInit', () => {
            if (!on()) return;
            const p = s.params.virtual;
            const own = Array.from(s.slidesEl.children).filter((el) => el.classList.contains(s.params.slideClass));
            if (!p.slides.length && own.length) {
                p.slides = own;
                own.forEach((el) => el.remove());
            } else {
                p.slides = p.slides.slice();
            }
            api.slides = p.slides;
            s.originalParams.virtual = p;
            s.userParams.virtual = p;
            s.el.classList.add(s.params.containerModifierClass + 'virtual');
        });
        s.hook('_position', (_, pos) => draw(pos));
        s.hook('slidesUpdated', () => { api.key = null; });
        s.hook('_destroy', () => {
            if (on()) s.el.classList.remove(s.params.containerModifierClass + 'virtual');
        });
    }

    function hashNavigation(s) {
        const on = () => s.params.hashNavigation.enabled;
        const slug = () => {
            const unit = s.units[s.activeIndex];
            const el = unit && unit.els[0];
            return el ? el.getAttribute('data-hash') || el.getAttribute('data-history') : null;
        };

        function read() {
            const value = decodeURIComponent(document.location.hash.replace('#', ''));
            const p = s.params.hashNavigation;
            if (!value) return -1;
            if (p.getSlideIndex) {
                const index = parseInt(p.getSlideIndex(s, value), 10);
                return isFinite(index) ? index : -1;
            }
            if (s.params.virtual.enabled) return s.params.virtual.slides.findIndex((item) => item instanceof Element && item.getAttribute('data-hash') === value);
            const slide = s.slides.find((el) => el.getAttribute('data-hash') === value || el.getAttribute('data-history') === value);
            return slide ? s.getSlideIndex(slide) : -1;
        }

        function write() {
            const value = slug();
            if (!on() || !s.initialized || value === null) return;
            const url = '#' + encodeURIComponent(value);
            if (document.location.hash === url) return;
            if (s.params.hashNavigation.replaceState) history.replaceState(history.state, '', url);
            else document.location.hash = url;
            s.emit('hashSet');
        }

        function change() {
            s.emit('hashChange');
            const index = read();
            if (index >= 0 && index !== s.activeIndex) s.slideTo(index);
        }

        s.hook('init', () => {
            if (!on()) return;
            const index = read();
            if (index >= 0) s.slideTo(index, 0, s.params.runCallbacksOnInit, true);
            if (s.params.hashNavigation.watchState) global.addEventListener('hashchange', change);
        });
        s.hook('transitionEnd', write);
        s.hook('_destroy', () => global.removeEventListener('hashchange', change));
    }

    function historyNavigation(s) {
        const on = () => s.params.history.enabled && !s.params.hashNavigation.enabled;
        const slugify = (text) => String(text).toLowerCase().trim().replace(/\s+/g, '-').replace(/[^\p{L}\p{N}_-]+/gu, '').replace(/--+/g, '-').replace(/^-+|-+$/g, '');
        const url = () => new URL(s.params.url || location.href, location.href);

        function read() {
            const parts = url().pathname.split('/').filter(Boolean).map(decodeURIComponent);
            const value = parts[parts.length - 1];
            const key = parts[parts.length - 2];
            if (s.params.history.key && key !== s.params.history.key) return -1;
            const slide = s.slides.find((el) => slugify(el.getAttribute('data-history')) === value);
            return slide ? s.getSlideIndex(slide) : -1;
        }

        function write() {
            const unit = s.units[s.activeIndex];
            const el = unit && unit.els[0];
            if (!on() || !s.initialized || !el || !el.hasAttribute('data-history')) return;
            const p = s.params.history;
            const here = url();
            const slug = slugify(el.getAttribute('data-history'));
            let path;
            if (p.root) path = p.root.replace(/\/$/, '') + '/' + (p.key ? p.key + '/' : '') + slug;
            else if (p.key) {
                const at = here.pathname.indexOf('/' + p.key + '/');
                const base = at >= 0 ? here.pathname.slice(0, at) : here.pathname.replace(/\/[^/]*$/, '');
                path = base + '/' + p.key + '/' + slug;
            } else {
                path = here.pathname.replace(/\/[^/]*$/, '') + '/' + slug;
            }
            if (p.keepQuery) path += here.search;
            if (history.state && history.state.value === slug) return;
            history[p.replaceState ? 'replaceState' : 'pushState']({ value: slug }, '', path);
        }

        function change() {
            const index = read();
            if (index >= 0) s.slideTo(index, s.params.speed, false, true);
        }

        s.hook('init', () => {
            if (!on()) return;
            const index = read();
            if (index >= 0) s.slideTo(index, 0, s.params.runCallbacksOnInit, true);
            if (!s.params.history.replaceState) global.addEventListener('popstate', change);
        });
        s.hook('transitionEnd', write);
        s.hook('_destroy', () => global.removeEventListener('popstate', change));
    }

    function controller(s) {
        const api = (s.controller = {});
        Object.defineProperty(api, 'control', {
            get: () => s.params.controller.control,
            set: (value) => { s.params.controller.control = value; }
        });
        const targets = () => {
            const value = s.params.controller.control;
            if (!value) return [];
            const nodes = typeof value === 'string' ? Array.from(document.querySelectorAll(value)) : list(value);
            return nodes.map((item) => (item instanceof Element ? item.swiper : item)).filter((item) => item && item.params && !item.destroyed && item !== s && item.initialized);
        };

        s.hook('setTranslate', (_, value, by) => {
            if (by || !s.initialized) return;
            targets().forEach((c) => {
                const p = s.params.controller;
                const map = (pos) => {
                    const range = s.looping ? s.total : s.maxPos() - s.minPos();
                    const other = c.looping ? c.total : c.maxPos() - c.minPos();
                    let part = range ? (pos - s.minPos()) / range : 0;
                    if (p.by === 'slide' && !s.looping && s.slidesGrid.length === c.slidesGrid.length) {
                        const i = clamp(s.snapFloor(pos), 0, s.snapGrid.length - 1);
                        const j = Math.min(i + 1, s.snapGrid.length - 1);
                        const a = s.snapGrid[i];
                        const b = s.snapGrid[j];
                        const k = b > a ? (pos - a) / (b - a) : 0;
                        const u = c.snapGrid[Math.min(i, c.snapGrid.length - 1)];
                        const v = c.snapGrid[Math.min(j, c.snapGrid.length - 1)];
                        part = other ? (u + (v - u) * k - c.minPos()) / other : 0;
                    }
                    if (p.inverse) part = 1 - part;
                    return c.minPos() + other * part;
                };
                const pos = map(s.rendered);
                c.stopAnimation();
                c.pos = pos;
                c.updateProgress();
                c.updateActiveIndex();
                c.updateSlidesClasses();
                c.render(pos, s);
            });
        });
    }

    function a11y(s) {
        let live = null;
        let undo = [];
        let byPointer = false;
        const on = () => s.params.a11y.enabled;
        const keep = (el, name, value) => { if (value != null && !el.hasAttribute(name)) el.setAttribute(name, value); };

        function notify(text) {
            if (live && text) live.textContent = text;
        }

        function buttons() {
            if (!on()) return;
            const nav = s.navigation;
            const free = s.looping || s.params.rewind;
            [[nav.nextEl, s.isEnd, 'nextSlideMessage'], [nav.prevEl, s.isBeginning, 'prevSlideMessage']].forEach(([els, edge, message]) => {
                list(els).forEach((el) => {
                    if (el.tagName !== 'BUTTON') {
                        keep(el, 'role', 'button');
                        el.tabIndex = !free && edge ? -1 : 0;
                    }
                    keep(el, 'aria-label', s.params.a11y[message]);
                    if (s.wrapperEl.id) el.setAttribute('aria-controls', s.wrapperEl.id);
                    el.setAttribute('aria-disabled', String(!free && edge));
                });
            });
        }

        function bullets() {
            const p = s.params.pagination;
            if (!on() || !p.enabled || p.type !== 'bullets') return;
            s.pagination.bullets.forEach((el, i) => {
                const index = i % Math.max(s.snapGrid.length, 1);
                if (p.clickable) {
                    if (el.tagName !== 'BUTTON') {
                        el.tabIndex = 0;
                        keep(el, 'role', 'button');
                    }
                    keep(el, 'aria-label', s.params.a11y.paginationBulletMessage.replace(/\{\{index\}\}/g, index + 1));
                }
                if (index === s.snapIndex) el.setAttribute('aria-current', 'true');
                else el.removeAttribute('aria-current');
            });
        }

        function slides() {
            if (!on()) return;
            const p = s.params.a11y;
            const count = s.params.virtual.enabled ? s.units.length : s.slides.filter((el) => !el.classList.contains(s.params.slideBlankClass)).length;
            s.slides.forEach((el, i) => {
                if (el.classList.contains(s.params.slideBlankClass)) {
                    el.setAttribute('aria-hidden', 'true');
                    return;
                }
                const index = s.params.virtual.enabled ? s.getSlideIndex(el) : i;
                keep(el, 'role', p.slideRole);
                keep(el, 'aria-roledescription', p.itemRoleDescriptionMessage);
                if (p.slideLabelMessage && (!el.hasAttribute('aria-label') || el.sfLabel)) {
                    el.sfLabel = true;
                    el.setAttribute('aria-label', p.slideLabelMessage.replace(/\{\{index\}\}/g, index + 1).replace(/\{\{slidesLength\}\}/g, count));
                }
            });
        }

        function key(e) {
            if (e.key !== 'Enter' && e.key !== ' ') return;
            const el = e.target.closest('[role="button"]');
            if (!el || el.tagName === 'BUTTON' || el.tagName === 'A') return;
            const own = list(s.navigation.nextEl).concat(list(s.navigation.prevEl), s.pagination.bullets);
            if (!own.includes(el)) return;
            e.preventDefault();
            el.click();
            const p = s.params.a11y;
            if (list(s.navigation.nextEl).includes(el)) notify(s.isEnd ? p.lastSlideMessage : p.nextSlideMessage);
            if (list(s.navigation.prevEl).includes(el)) notify(s.isBeginning ? p.firstSlideMessage : p.prevSlideMessage);
        }

        s.hook('afterInit', () => {
            if (!on()) return;
            const p = s.params.a11y;
            live = make('span', p.notificationClass);
            live.setAttribute('aria-live', 'assertive');
            live.setAttribute('aria-atomic', 'true');
            s.el.append(live);
            keep(s.el, 'aria-roledescription', p.containerRoleDescriptionMessage);
            keep(s.el, 'aria-label', p.containerMessage);
            keep(s.el, 'role', p.containerRole);
            if (!s.wrapperEl.id) s.wrapperEl.id = p.id || 'swiper-wrapper-' + Math.random().toString(16).slice(2, 12);
            if (p.wrapperLiveRegion) keep(s.wrapperEl, 'aria-live', s.params.autoplay.enabled ? 'off' : 'polite');
            const add = (target, name, fn, options) => {
                target.addEventListener(name, fn, options);
                undo.push(() => target.removeEventListener(name, fn, options));
            };
            add(document, 'keydown', key);
            add(s.el, 'pointerdown', () => {
                byPointer = true;
                setTimeout(() => { byPointer = false; }, 100);
            }, true);
            add(s.el, 'focusin', (e) => {
                if (!s.params.a11y.scrollOnFocus || byPointer || s.params.cssMode) return;
                const slide = e.target.closest('.' + s.params.slideClass);
                if (!slide || slide.parentNode !== s.slidesEl || !slide.sfUnit) return;
                s.el.scrollLeft = 0;
                s.el.scrollTop = 0;
                if (s.visibleUnits(s.pos).some((u) => u === slide.sfUnit && u.offset + u.shift - s.pos >= -1 && u.offset + u.shift + u.size - s.pos <= s.size + 1)) return;
                s.slideTo(slide.sfUnit.index, 0);
            });
            buttons();
            bullets();
            slides();
        });
        s.hook('toEdge fromEdge lock unlock', () => { if (s.initialized) buttons(); });
        s.hook('paginationUpdate', () => { if (s.initialized) bullets(); });
        s.hook('slidesLengthChange virtualUpdate', () => { if (s.initialized) slides(); });
        s.hook('_destroy', () => {
            undo.forEach((fn) => fn());
            undo = [];
            if (live) live.remove();
        });
    }

    function effectExtras(s) {
        s.hook('touchEnd', () => { s.cardDrag = s.params.effect === 'cards' && s.swipeDirection !== undefined; });
        s.hook('transitionEnd', () => { s.cardDrag = false; });
        s.hook('_destroy', () => { if (s.effect && s.effect.destroy) s.effect.destroy(s); });
    }

    const MODULES = [virtual, navigation, pagination, scrollbar, autoplay, keyboard, mousewheel, parallax, thumbs, zoom, hashNavigation, historyNavigation, controller, a11y, effectExtras];

    Slider.version = VERSION;
    Slider.Zoomer = Zoomer;
    Slider.effects = EFFECTS;

    global.SimflexSlider = Slider;
    if (!global.Swiper) global.Swiper = Slider;
})(window);
