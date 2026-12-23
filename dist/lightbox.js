(function (global) {
    'use strict';

    function svg(inner) {
        return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + inner + '</svg>';
    }

    function line(d) {
        return '<path d="' + d + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>';
    }

    var SPEAKER = '<path fill="currentColor" d="M4 9h3l4.4-3.52A1 1 0 0 1 13 6.26v11.48a1 1 0 0 1-1.6.78L7 15H4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1Z"/>';

    var ICONS = {
        pause: svg('<path fill="currentColor" d="M7 4h3a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm7 0h3a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z"/>'),
        volume: svg(SPEAKER + line('M16.5 9.5a3.5 3.5 0 0 1 0 5M19 7a7 7 0 0 1 0 10')),
        muted: svg(SPEAKER + line('m16.5 9.5 5 5m0-5-5 5')),
        fullscreen: svg(line('M4 9V5a1 1 0 0 1 1-1h4m6 0h4a1 1 0 0 1 1 1v4m0 6v4a1 1 0 0 1-1 1h-4m-6 0H5a1 1 0 0 1-1-1v-4')),
        exitFullscreen: svg(line('M9 4v4a1 1 0 0 1-1 1H4m16 0h-4a1 1 0 0 1-1-1V4m0 16v-4a1 1 0 0 1 1-1h4M4 15h4a1 1 0 0 1 1 1v4')),
        zoomIn: svg(line('M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13Zm9.5 3-4.9-4.9M10.5 7.5v6m-3-3h6')),
        zoomOut: svg(line('M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13Zm9.5 3-4.9-4.9M7.5 10.5h6')),
        share: svg(line('M18 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM6 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM18 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM8.2 10.8l7.6-4.6m-7.6 7.6 7.6 4.6')),
        download: svg(line('M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 20h14')),
        close: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M17.293 5.293a1 1 0 1 1 1.414 1.414L13.414 12l5.293 5.293a1 1 0 0 1-1.414 1.414L12 13.414l-5.293 5.293a1 1 0 0 1-1.414-1.414L10.586 12 5.293 6.707a1 1 0 0 1 1.414-1.414L12 10.586l5.293-5.293Z"/></svg>',
        prev: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M19 13H7.414l5.293 5.293a1 1 0 0 1-1.414 1.414l-7-7a1 1 0 0 1 0-1.414l7-7a1 1 0 1 1 1.414 1.414L7.414 11H19a1 1 0 1 1 0 2Z"/></svg>',
        next: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M5 11h11.586l-5.293-5.293a1 1 0 0 1 1.414-1.414l7 7a1 1 0 0 1 0 1.414l-7 7a1 1 0 0 1-1.414-1.414L16.586 13H5a1 1 0 1 1 0-2Z"/></svg>',
        play: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M7 4.87a1 1 0 0 1 1.5-.86l11 7.13a1 1 0 0 1 0 1.72l-11 7.13A1 1 0 0 1 7 19.13V4.87Z"/></svg>',
        loader: '<svg class="lb__loader" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><defs><linearGradient id="lb-loader-gradient" x1="44" y1="24" x2="4" y2="24" gradientUnits="userSpaceOnUse"><stop stop-color="var(--lb-loader-from, #4dc3ff)"/><stop offset="1" stop-color="var(--lb-loader-to, #3388ff)"/></linearGradient></defs><path fill="url(#lb-loader-gradient)" d="M4 24a20 20 0 1 0 20-20v4a16 16 0 1 1-16 16H4Z"/></svg>'
    };

    var L10N = {
        dialog: 'Просмотр',
        close: 'Закрыть',
        prev: 'Предыдущий',
        next: 'Следующий',
        error: 'Не удалось загрузить',
        counter: '{index} из {total}',
        thumbs: 'Миниатюры',
        thumb: 'Перейти к {index}',
        play: 'Воспроизвести',
        pause: 'Пауза',
        mute: 'Выключить звук',
        unmute: 'Включить звук',
        volume: 'Громкость',
        seek: 'Перемотка',
        speed: 'Скорость воспроизведения',
        seconds: 'с',
        fullscreen: 'Во весь экран',
        exitFullscreen: 'Выйти из полноэкранного режима',
        zoomIn: 'Приблизить',
        zoomOut: 'Отдалить',
        slideshowStart: 'Запустить слайдшоу',
        slideshowStop: 'Остановить слайдшоу',
        share: 'Поделиться',
        download: 'Скачать',
        copied: 'Ссылка скопирована'
    };

    var DEFAULTS = {
        loop: true,
        keyboard: true,
        history: true,
        closeOnBackdrop: true,
        swipeToClose: true,
        size: null,
        className: '',
        startIndex: 0,
        thumbs: true,
        zoom: true,
        zoomMax: 4,
        morph: true,
        hash: true,
        preload: 2,
        slideshowDelay: 4000,
        toolbar: {
            zoom: true,
            slideshow: true,
            fullscreen: true,
            share: true,
            download: true
        },
        video: {
            autoplay: true,
            muted: false,
            autoplayMuted: false,
            customControls: true,
            remember: true,
            controlsList: 'nodownload'
        },
        l10n: {},
        on: {}
    };

    var IMAGE_RE = /\.(jpe?g|png|webp|avif|gif|svg|bmp)$/i;
    var VIDEO_RE = /\.(mp4|webm|ogv|ogg|mov|m4v)$/i;
    var NO_DRAG = '.lb__btn, .lb__thumbs, .lb__vc, .lb__unmute, video, iframe, input, textarea, select, button, a[href], [contenteditable], [data-lightbox-nodrag]';
    var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), iframe, video[controls], [tabindex]:not([tabindex="-1"])';

    var current = null;
    var bindings = [];
    var videoTimes = {};
    var SPEEDS = [1, 1.25, 1.5, 2, 0.5];

    function fsElement() {
        return document.fullscreenElement || document.webkitFullscreenElement || null;
    }

    function fsEnabled() {
        return !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);
    }

    function fsRequest(el) {
        var fn = el.requestFullscreen || el.webkitRequestFullscreen;
        if (!fn) return;
        var result = fn.call(el);
        if (result && result.catch) result.catch(function () {});
    }

    function fsExit() {
        var fn = document.exitFullscreen || document.webkitExitFullscreen;
        if (!fn || !fsElement()) return;
        var result = fn.call(document);
        if (result && result.catch) result.catch(function () {});
    }

    function readVolume() {
        try {
            return JSON.parse(global.localStorage.getItem('lb-video') || 'null');
        } catch (e) {
            return null;
        }
    }

    function saveVolume(video) {
        try {
            global.localStorage.setItem('lb-video', JSON.stringify({ volume: video.volume, muted: video.muted }));
        } catch (e) {}
    }

    function formatTime(t) {
        t = Math.max(Math.floor(t || 0), 0);
        var h = Math.floor(t / 3600);
        var m = Math.floor((t % 3600) / 60);
        var sec = (t % 60 < 10 ? '0' : '') + (t % 60);
        return h ? h + ':' + (m < 10 ? '0' : '') + m + ':' + sec : m + ':' + sec;
    }

    function copyText(text) {
        if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text);
        return new Promise(function (resolve, reject) {
            var area = document.createElement('textarea');
            area.value = text;
            area.setAttribute('readonly', '');
            area.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
            document.body.appendChild(area);
            area.select();
            var ok = false;
            try { ok = document.execCommand('copy'); } catch (e) {}
            area.remove();
            if (ok) resolve(); else reject();
        });
    }

    function morphStyle(src, img) {
        var t = img.getBoundingClientRect();
        if (!t.width || !t.height) return null;
        var s = src.rect;
        var scale = Math.max(s.width / t.width, s.height / t.height);
        var ix = Math.max((t.width - s.width / scale) / 2, 0);
        var iy = Math.max((t.height - s.height / scale) / 2, 0);
        var dx = s.left + s.width / 2 - (t.left + t.width / 2);
        var dy = s.top + s.height / 2 - (t.top + t.height / 2);
        return {
            transform: 'translate3d(' + dx + 'px, ' + dy + 'px, 0) scale(' + scale + ')',
            clip: 'inset(' + iy + 'px ' + ix + 'px round ' + (src.radius / scale) + 'px)'
        };
    }

    var MORPH_REST = { transform: 'translate3d(0px, 0px, 0) scale(1)', clip: 'inset(0px 0px round 0px)' };

    function assign(target) {
        for (var i = 1; i < arguments.length; i++) {
            var src = arguments[i];
            if (!src) continue;
            for (var key in src) {
                if (Object.prototype.hasOwnProperty.call(src, key)) target[key] = src[key];
            }
        }
        return target;
    }

    function mergeOptions(options) {
        options = options || {};
        var result = assign({}, DEFAULTS, options);
        result.video = assign({}, DEFAULTS.video, options.video);
        result.toolbar = assign({}, DEFAULTS.toolbar, options.toolbar);
        result.l10n = assign({}, L10N, options.l10n);
        result.on = assign({}, options.on);
        return result;
    }

    function cleanUrl(src) {
        return String(src || '').split(/[?#]/)[0];
    }

    function embedUrl(src) {
        var m;
        if ((m = src.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/))) {
            return 'https://www.youtube.com/embed/' + m[1] + '?autoplay=1&rel=0';
        }
        if ((m = src.match(/rutube\.ru\/(?:video|play\/embed|shorts)\/([\w]+)/))) {
            return 'https://rutube.ru/play/embed/' + m[1] + '?autoplay=1';
        }
        if ((m = src.match(/(?:vk\.com|vkvideo\.ru)\/(?:.*[?&]z=)?video(-?\d+)_(\d+)/))) {
            return 'https://vk.com/video_ext.php?oid=' + m[1] + '&id=' + m[2] + '&autoplay=1';
        }
        if ((m = src.match(/vimeo\.com\/(?:video\/)?(\d+)/))) {
            return 'https://player.vimeo.com/video/' + m[1] + '?autoplay=1';
        }
        return '';
    }

    function detectType(src) {
        if (!src || src.charAt(0) === '#') return 'inline';
        if (/^data:image\//.test(src)) return 'image';
        var path = cleanUrl(src);
        if (IMAGE_RE.test(path)) return 'image';
        if (VIDEO_RE.test(path)) return 'video';
        if (embedUrl(src)) return 'iframe';
        return 'image';
    }

    function normalizeType(type) {
        type = String(type || '').toLowerCase();
        if (type === 'html5video') return 'video';
        if (type === 'youtube' || type === 'vimeo' || type === 'rutube' || type === 'video-embed') return 'iframe';
        return type;
    }

    function videoMime(src) {
        var ext = (cleanUrl(src).match(/\.(\w+)$/) || [])[1];
        ext = ext ? ext.toLowerCase() : '';
        if (ext === 'webm') return 'video/webm';
        if (ext === 'ogv' || ext === 'ogg') return 'video/ogg';
        if (ext === 'mov') return 'video/quicktime';
        if (ext === 'mp4' || ext === 'm4v') return 'video/mp4';
        return '';
    }

    function itemFromElement(el) {
        var d = el.dataset;
        var href = el.getAttribute('href') || '';
        if (href === '#' || /^javascript:/i.test(href)) href = '';
        var src = d.src || href;
        var thumb = el.tagName === 'IMG' ? el : el.querySelector('img');
        return {
            el: el,
            src: src,
            type: normalizeType(d.type) || detectType(src),
            caption: d.caption || '',
            poster: d.poster || '',
            srcset: d.srcset || '',
            sizes: d.sizes || '',
            thumb: d.thumb || (thumb && (thumb.currentSrc || thumb.getAttribute('src'))) || '',
            alt: d.alt || (thumb && thumb.getAttribute('alt')) || '',
            download: d.download,
            share: d.share,
            zoom: d.zoom
        };
    }

    function normalizeItem(item) {
        if (item instanceof Element) return itemFromElement(item);
        if (typeof item === 'string') item = { src: item };
        var result = assign({ src: '', caption: '', poster: '', srcset: '', sizes: '', alt: '', thumb: '' }, item);
        result.type = normalizeType(result.type) || (result.html != null ? 'html' : detectType(result.src));
        return result;
    }

    function off(value) {
        return value === false || value === 'false' || value === '0' || value === 'no';
    }

    function customUrl(value) {
        return typeof value === 'string' && value !== '' && value !== 'true' && !off(value) ? value : '';
    }

    function isIgnored(el) {
        return el.hasAttribute('data-lightbox-ignore') || !!el.closest('.swiper-slide-duplicate');
    }

    function reducedMotion() {
        return global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    function create(tag, className, html) {
        var el = document.createElement(tag);
        if (className) el.className = className;
        if (html != null) el.innerHTML = html;
        return el;
    }

    function button(className, icon, label) {
        var btn = create('button', 'lb__btn ' + className, icon);
        btn.type = 'button';
        btn.setAttribute('aria-label', label);
        return btn;
    }

    function setButton(btn, icon, label) {
        if (!btn) return;
        btn.innerHTML = icon;
        btn.setAttribute('aria-label', label);
    }

    function vcButton(icon, label) {
        var btn = create('button', 'lb__vc-btn', icon);
        btn.type = 'button';
        btn.setAttribute('aria-label', label);
        return btn;
    }

    function range(label, max, step) {
        var input = document.createElement('input');
        input.type = 'range';
        input.className = 'lb__vc-range';
        input.min = '0';
        input.max = String(max);
        input.step = String(step);
        input.value = '0';
        input.setAttribute('aria-label', label);
        return input;
    }

    function Player(lb, root, video, item) {
        var self = this;
        var o = lb.options.video;
        var l = lb.options.l10n;
        this.lb = lb;
        this.root = root;
        this.video = video;
        this.item = item;
        this.l10n = l;
        this.autoMuted = video.muted && !!o.autoplayMuted && !o.muted;
        root.classList.add('lb__player--paused');

        this.big = button('lb__vplay', ICONS.play, l.play);
        this.unmuteBtn = create('button', 'lb__unmute', ICONS.muted + '<span></span>');
        this.unmuteBtn.type = 'button';
        this.unmuteBtn.lastChild.textContent = l.unmute;
        this.unmuteBtn.hidden = !this.autoMuted;
        this.hint = create('div', 'lb__vc-hint');
        this.hint.setAttribute('aria-hidden', 'true');

        var bar = create('div', 'lb__vc');
        this.seekBox = create('div', 'lb__vc-seek', '<div class="lb__vc-track"><div class="lb__vc-buffer"></div><div class="lb__vc-fill"></div></div>');
        this.seek = range(l.seek, 1000, 1);
        this.seekBox.appendChild(this.seek);
        var row = create('div', 'lb__vc-row');
        this.playBtn = vcButton(ICONS.play, l.play);
        this.muteBtn = vcButton(ICONS.volume, l.mute);
        this.volBox = create('div', 'lb__vc-volume', '<div class="lb__vc-track"><div class="lb__vc-fill"></div></div>');
        this.vol = range(l.volume, 1, 0.05);
        this.volBox.appendChild(this.vol);
        this.time = create('div', 'lb__vc-time');
        this.speedBtn = create('button', 'lb__vc-btn lb__vc-speed');
        this.speedBtn.type = 'button';
        this.speedBtn.setAttribute('aria-label', l.speed);
        this.fullBtn = fsEnabled() || video.webkitEnterFullscreen ? vcButton(ICONS.fullscreen, l.fullscreen) : null;
        [this.playBtn, this.muteBtn, this.volBox, this.time, create('div', 'lb__vc-spacer'), this.speedBtn, this.fullBtn].forEach(function (el) {
            if (el) row.appendChild(el);
        });
        bar.appendChild(this.seekBox);
        bar.appendChild(row);
        [this.big, this.unmuteBtn, this.hint, bar].forEach(function (el) { root.appendChild(el); });

        var on = function (el, name, fn) { el.addEventListener(name, fn); };
        var toggle = function () { self.toggle(); };
        var render = function () { self.render(); };
        on(this.big, 'click', toggle);
        on(this.playBtn, 'click', toggle);
        on(this.muteBtn, 'click', function () { self.setMuted(!video.muted); });
        on(this.unmuteBtn, 'click', function () { self.setMuted(false); });
        on(this.speedBtn, 'click', function () { self.cycleSpeed(); });
        if (this.fullBtn) on(this.fullBtn, 'click', function () { self.toggleFullscreen(); });
        on(this.seek, 'input', function () {
            self.scrubbing = true;
            var d = video.duration;
            if (d && isFinite(d)) video.currentTime = self.seek.value / 1000 * d;
            self.render();
        });
        on(this.seek, 'change', function () { self.scrubbing = false; });
        on(this.vol, 'input', function () {
            var v = parseFloat(self.vol.value) || 0;
            video.volume = v;
            video.muted = v === 0;
        });
        on(video, 'pointerdown', function (e) { self.pointerType = e.pointerType; });
        on(video, 'click', function (e) { self.onClick(e); });
        on(root, 'pointermove', function (e) { if (e.pointerType === 'mouse') self.wake(); });
        on(root, 'focusin', function () { self.wake(); });
        on(video, 'play', function () { self.syncPlay(); });
        on(video, 'pause', function () { self.syncPlay(); });
        on(video, 'timeupdate', function () {
            self.remember();
            if (!self.raf) self.render();
        });
        on(video, 'progress', render);
        on(video, 'durationchange', render);
        on(video, 'volumechange', function () {
            if (!self.autoMuted && !o.muted) saveVolume(video);
            self.syncVolume();
        });
        on(video, 'ratechange', function () { self.syncSpeed(); });
        on(video, 'loadedmetadata', function () {
            self.restore();
            self.fit();
            self.render();
        });
        on(video, 'ended', function () {
            delete videoTimes[item.src];
            self.syncPlay();
            lb.onVideoEnded(video);
        });
        this.syncVolume();
        this.syncSpeed();
        this.render();
    }

    Player.prototype.play = function () {
        var self = this;
        var video = this.video;
        var playing = video.play();
        if (playing && playing.catch) playing.catch(function (err) {
            if (!err || err.name !== 'NotAllowedError' || video.muted || !self.root.isConnected) return;
            self.autoMuted = true;
            self.unmuteBtn.hidden = false;
            video.muted = true;
            var again = video.play();
            if (again && again.catch) again.catch(function () {});
        });
    };

    Player.prototype.toggle = function () {
        if (this.video.paused || this.video.ended) this.play();
        else this.video.pause();
    };

    Player.prototype.setMuted = function (muted) {
        var video = this.video;
        if (!muted) {
            this.autoMuted = false;
            this.unmuteBtn.hidden = true;
            if (!video.volume) video.volume = 0.5;
        }
        video.muted = muted;
    };

    Player.prototype.syncPlay = function () {
        var l = this.l10n;
        var paused = this.video.paused;
        this.root.classList.toggle('lb__player--paused', paused);
        setButton(this.playBtn, paused ? ICONS.play : ICONS.pause, paused ? l.play : l.pause);
        this.big.setAttribute('tabindex', paused ? '0' : '-1');
        if (paused) {
            this.stopRaf();
            this.render();
        } else if (!this.raf) {
            var self = this;
            var tick = function () {
                self.render();
                self.raf = requestAnimationFrame(tick);
            };
            this.raf = requestAnimationFrame(tick);
        }
        this.wake();
    };

    Player.prototype.stopRaf = function () {
        if (this.raf) cancelAnimationFrame(this.raf);
        this.raf = null;
    };

    Player.prototype.syncVolume = function () {
        var l = this.l10n;
        var video = this.video;
        var silent = video.muted || !video.volume;
        setButton(this.muteBtn, silent ? ICONS.muted : ICONS.volume, silent ? l.unmute : l.mute);
        var value = silent ? 0 : video.volume;
        this.vol.value = String(value);
        this.volBox.style.setProperty('--_p', value * 100 + '%');
        if (!video.muted) {
            this.autoMuted = false;
            this.unmuteBtn.hidden = true;
        }
    };

    Player.prototype.syncSpeed = function () {
        this.speedBtn.textContent = String(this.video.playbackRate).replace('.', ',') + '×';
    };

    Player.prototype.cycleSpeed = function () {
        var i = SPEEDS.indexOf(this.video.playbackRate);
        this.video.playbackRate = SPEEDS[(i + 1) % SPEEDS.length];
    };

    Player.prototype.render = function () {
        var v = this.video;
        var d = v.duration;
        var ok = d && isFinite(d);
        var t = v.currentTime || 0;
        var p = ok ? Math.min(t / d, 1) : 0;
        if (!this.scrubbing) this.seek.value = String(Math.round(p * 1000));
        var buffered = 0;
        if (ok && v.buffered) {
            for (var i = 0; i < v.buffered.length; i++) {
                if (v.buffered.start(i) <= t + 0.5) buffered = Math.max(buffered, v.buffered.end(i));
            }
        }
        this.seekBox.style.setProperty('--_p', p * 100 + '%');
        this.seekBox.style.setProperty('--_b', (ok ? Math.min(buffered / d, 1) : 0) * 100 + '%');
        var text = formatTime(t) + ' / ' + formatTime(ok ? d : 0);
        if (this.time.textContent !== text) {
            this.time.textContent = text;
            this.seek.setAttribute('aria-valuetext', text);
        }
    };

    Player.prototype.wake = function () {
        var self = this;
        this.root.classList.remove('lb__player--idle');
        clearTimeout(this.idleTimer);
        if (!this.video.paused) this.idleTimer = setTimeout(function () { self.hide(); }, 2500);
    };

    Player.prototype.hide = function () {
        clearTimeout(this.idleTimer);
        if (!this.video.paused && !this.scrubbing) this.root.classList.add('lb__player--idle');
    };

    Player.prototype.onClick = function (e) {
        var self = this;
        var now = performance.now();
        var double = this.lastClick && now - this.lastClick < 300;
        this.lastClick = double ? 0 : now;
        if (this.pointerType === 'touch') {
            clearTimeout(this.clickTimer);
            if (double) {
                var r = this.video.getBoundingClientRect();
                var rel = (e.clientX - r.left) / r.width;
                if (rel < 0.35) this.skip(-10);
                else if (rel > 0.65) this.skip(10);
                else this.toggle();
                return;
            }
            var idle = this.root.classList.contains('lb__player--idle');
            this.clickTimer = setTimeout(function () {
                if (idle || self.video.paused) self.wake();
                else self.hide();
            }, 300);
            return;
        }
        this.toggle();
        if (double) {
            this.toggle();
            this.toggleFullscreen();
        }
    };

    Player.prototype.skip = function (sec) {
        var video = this.video;
        var d = isFinite(video.duration) ? video.duration : Infinity;
        video.currentTime = Math.min(Math.max((video.currentTime || 0) + sec, 0), d);
        var hint = this.hint;
        hint.textContent = (sec > 0 ? '+' : '−') + Math.abs(sec) + ' ' + this.l10n.seconds;
        hint.classList.toggle('lb__vc-hint--next', sec > 0);
        hint.classList.add('lb__vc-hint--visible');
        clearTimeout(this.hintTimer);
        this.hintTimer = setTimeout(function () { hint.classList.remove('lb__vc-hint--visible'); }, 600);
        this.render();
        this.wake();
    };

    Player.prototype.toggleFullscreen = function () {
        if (fsEnabled()) {
            if (fsElement() === this.root) fsExit();
            else fsRequest(this.root);
        } else if (this.video.webkitEnterFullscreen) {
            this.video.webkitEnterFullscreen();
        }
    };

    Player.prototype.syncFullscreen = function () {
        var on = fsElement() === this.root;
        var l = this.l10n;
        this.root.classList.toggle('lb__player--fullscreen', on);
        setButton(this.fullBtn, on ? ICONS.exitFullscreen : ICONS.fullscreen, on ? l.exitFullscreen : l.fullscreen);
        this.fit();
    };

    Player.prototype.fit = function () {
        var root = this.root;
        if (fsElement() === root) {
            root.style.width = '';
            root.style.height = '';
            return;
        }
        var box = root.parentNode;
        if (!box) return;
        var cw = box.clientWidth;
        var ch = box.clientHeight;
        if (!cw || !ch) return;
        var v = this.video;
        var ratio = v.videoWidth && v.videoHeight ? v.videoWidth / v.videoHeight : 16 / 9;
        var w = Math.min(cw, ch * ratio);
        root.style.width = w + 'px';
        root.style.height = w / ratio + 'px';
    };

    Player.prototype.remember = function () {
        if (!this.lb.options.video.remember) return;
        var t = this.video.currentTime;
        if (t > 1 && !this.video.ended) videoTimes[this.item.src] = t;
    };

    Player.prototype.restore = function () {
        if (!this.lb.options.video.remember) return;
        var t = videoTimes[this.item.src];
        if (t && t < this.video.duration - 1) this.video.currentTime = t;
    };

    Player.prototype.destroy = function () {
        this.remember();
        this.stopRaf();
        clearTimeout(this.idleTimer);
        clearTimeout(this.clickTimer);
        clearTimeout(this.hintTimer);
        if (fsElement() === this.root) fsExit();
    };

    function Lightbox(items, options) {
        this.options = mergeOptions(options);
        this.items = (items || []).map(normalizeItem);
        this.count = this.items.length;
        this.loop = this.options.loop && this.count > 2;
        this.index = Math.min(Math.max(parseInt(this.options.startIndex, 10) || 0, 0), Math.max(this.count - 1, 0));
        this.slides = {};
        this.listeners = {};
        this.restores = [];
        this.pointer = null;
        this.points = {};
        this.preloaded = {};
        this.isOpen = false;
        this.isClosing = false;
        this.historyPushed = false;

        var handlers = this.options.on;
        for (var name in handlers) {
            if (typeof handlers[name] === 'function') this.on(name, handlers[name]);
        }
    }

    Lightbox.prototype.on = function (name, fn) {
        (this.listeners[name] = this.listeners[name] || []).push(fn);
        return this;
    };

    Lightbox.prototype.off = function (name, fn) {
        var list = this.listeners[name];
        if (list) this.listeners[name] = fn ? list.filter(function (f) { return f !== fn; }) : [];
        return this;
    };

    Lightbox.prototype.emit = function (name, data) {
        var payload = assign({ instance: this, index: this.index, item: this.items[this.index] }, data);
        (this.listeners[name] || []).slice().forEach(function (fn) { fn(payload); });
        if (this.root) {
            this.root.dispatchEvent(new CustomEvent('lightbox:' + name, { detail: payload, bubbles: true }));
        }
    };

    Lightbox.prototype.open = function () {
        if (!this.count || this.isOpen) return this;
        var inheritedHistory = false;
        this.lastFocus = document.activeElement;
        if (current && current !== this) {
            inheritedHistory = current.historyPushed;
            this.lastFocus = current.lastFocus;
            current.historyPushed = false;
            current.destroy();
        }
        current = this;
        this.isOpen = true;
        this.baseUrl = this.options.fromHash ? location.href.split('#')[0] : location.href;

        this.build();
        this.lockScroll();
        this.bindEvents();
        if (inheritedHistory) {
            this.historyPushed = true;
            global.addEventListener('popstate', this.handlers.popstate);
        } else if (this.options.history) {
            this.pushHistory();
        }

        this.setIndex(this.index, 0, false);
        this.emit('open');

        var root = this.root;
        var source = this.morphSource(this.index);
        var img = source && this.morphTarget();
        var from = null;
        if (img) {
            img.style.transform = 'none';
            from = morphStyle(source, img);
        }
        root.offsetWidth;
        if (from) {
            root.classList.add('lb--morph');
            img.style.transition = 'none';
            img.style.transform = from.transform;
            img.style.clipPath = from.clip;
            img.offsetWidth;
            img.style.transition = '';
            root.classList.add('lb--open');
            img.style.transform = MORPH_REST.transform;
            img.style.clipPath = MORPH_REST.clip;
            var self = this;
            setTimeout(function () {
                if (!self.root || self.isClosing) return;
                self.root.classList.remove('lb--morph');
                if (!self.zoom) img.style.transform = '';
                img.style.clipPath = '';
            }, this.duration() + 20);
        } else {
            if (img) img.style.transform = '';
            root.classList.add('lb--open');
        }
        root.focus({ preventScroll: true });
        return this;
    };

    Lightbox.prototype.duration = function () {
        if (reducedMotion() || !this.root) return 0;
        return (parseFloat(getComputedStyle(this.root).getPropertyValue('--_duration')) || 0.25) * 1000;
    };

    Lightbox.prototype.morphSource = function (i) {
        var item = this.items[i];
        if (!this.options.morph || reducedMotion() || !item || item.type !== 'image' || !item.el) return null;
        var el = item.el;
        var img = el.tagName === 'IMG' ? el : el.querySelector('img');
        if (!img || !document.contains(img)) return null;
        var r = img.getBoundingClientRect();
        if (r.width < 2 || r.height < 2 || r.bottom < 0 || r.right < 0 || r.top > global.innerHeight || r.left > global.innerWidth) return null;
        return { rect: r, radius: parseFloat(getComputedStyle(img).borderTopLeftRadius) || 0 };
    };

    Lightbox.prototype.morphTarget = function () {
        var slide = this.slides[this.index];
        if (!slide || slide.getAttribute('data-state') !== 'ready') return null;
        return slide.querySelector('.lb__image');
    };

    Lightbox.prototype.build = function () {
        var o = this.options;
        var l = o.l10n;
        var root = create('div', 'lb');
        if (o.size) root.classList.add('lb--size-' + o.size);
        if (o.className) root.className += ' ' + o.className;
        if (this.count < 2) root.classList.add('lb--single');
        root.setAttribute('role', 'dialog');
        root.setAttribute('aria-modal', 'true');
        root.setAttribute('aria-label', l.dialog);
        root.tabIndex = -1;

        this.backdrop = create('div', 'lb__backdrop');
        this.stage = create('div', 'lb__stage');
        var toolbar = create('div', 'lb__toolbar');
        this.counter = create('div', 'lb__counter');
        this.counter.setAttribute('aria-live', 'polite');
        this.btnClose = button('lb__close', ICONS.close, l.close);
        var tb = o.toolbar;
        var actions = create('div', 'lb__actions');
        if (tb.zoom && o.zoom) this.btnZoom = button('lb__zoom', ICONS.zoomIn, l.zoomIn);
        if (tb.slideshow && this.count > 1) this.btnSlideshow = button('lb__slideshow', ICONS.play, l.slideshowStart);
        if (tb.fullscreen && fsEnabled()) this.btnFull = button('lb__fullscreen', ICONS.fullscreen, l.fullscreen);
        if (tb.share) this.btnShare = button('lb__share', ICONS.share, l.share);
        if (tb.download) this.btnDownload = button('lb__download', ICONS.download, l.download);
        [this.btnZoom, this.btnSlideshow, this.btnFull, this.btnShare, this.btnDownload, this.btnClose].forEach(function (btn) {
            if (btn) actions.appendChild(btn);
        });
        this.timer = create('div', 'lb__timer');
        this.btnPrev = button('lb__nav lb__nav--prev', ICONS.prev, l.prev);
        this.btnNext = button('lb__nav lb__nav--next', ICONS.next, l.next);

        toolbar.appendChild(this.counter);
        toolbar.appendChild(actions);
        root.appendChild(this.backdrop);
        root.appendChild(this.timer);
        root.appendChild(this.stage);
        root.appendChild(toolbar);
        root.appendChild(this.btnPrev);
        root.appendChild(this.btnNext);
        if (o.thumbs && this.count > 1) this.buildThumbs(root);

        document.body.appendChild(root);
        this.root = root;
    };

    Lightbox.prototype.buildThumbs = function (root) {
        var self = this;
        var l = this.options.l10n;
        var list = create('div', 'lb__thumbs');
        list.setAttribute('role', 'group');
        list.setAttribute('aria-label', l.thumbs);
        this.thumbs = this.items.map(function (item, i) {
            var src = item.thumb || (item.type === 'image' ? item.src : item.poster);
            var btn = create('button', 'lb__thumb');
            btn.type = 'button';
            btn.setAttribute('aria-label', l.thumb.replace('{index}', i + 1));
            if (src) {
                var img = new Image();
                img.alt = '';
                img.loading = 'lazy';
                img.decoding = 'async';
                img.draggable = false;
                img.src = src;
                btn.appendChild(img);
            }
            if (item.type === 'video' || item.type === 'iframe') btn.insertAdjacentHTML('beforeend', ICONS.play);
            btn.addEventListener('click', function () { self.goTo(i); });
            list.appendChild(btn);
            return btn;
        });
        this.thumbList = list;
        root.classList.add('lb--thumbs');
        root.appendChild(list);
    };

    Lightbox.prototype.syncThumbs = function (smooth) {
        if (!this.thumbs) return;
        var index = this.index;
        this.thumbs.forEach(function (btn, i) {
            btn.setAttribute('aria-current', String(i === index));
        });
        var list = this.thumbList;
        var active = this.thumbs[index];
        var left = active.offsetLeft - (list.clientWidth - active.offsetWidth) / 2;
        try {
            list.scrollTo({ left: left, behavior: smooth && !reducedMotion() ? 'smooth' : 'auto' });
        } catch (e) {
            list.scrollLeft = left;
        }
    };

    Lightbox.prototype.bindEvents = function () {
        var self = this;
        this.handlers = {
            keydown: function (e) { self.onKeydown(e); },
            pointerdown: function (e) { self.onPointerDown(e); },
            pointermove: function (e) { self.onPointerMove(e); },
            pointerup: function (e) { self.onPointerUp(e); },
            pointercancel: function (e) { self.onPointerCancel(e); },
            dragstart: function (e) { if (e.target.tagName === 'IMG') e.preventDefault(); },
            resize: function () {
                self.resetZoom(false);
                self.fitPlayers();
            },
            wheel: function (e) { self.onWheel(e); },
            fullscreen: function () { self.onFullscreenChange(); },
            popstate: function () { self.historyPushed = false; self.close(); }
        };
        this.btnClose.addEventListener('click', function () { self.close(); });
        this.btnPrev.addEventListener('click', function () { self.prev(); });
        this.btnNext.addEventListener('click', function () { self.next(); });
        if (this.btnZoom) this.btnZoom.addEventListener('click', function () { self.toggleZoom(); });
        if (this.btnSlideshow) this.btnSlideshow.addEventListener('click', function () { self.toggleSlideshow(); });
        if (this.btnFull) this.btnFull.addEventListener('click', function () { self.toggleFullscreen(); });
        if (this.btnShare) this.btnShare.addEventListener('click', function () { self.share(); });
        if (this.btnDownload) this.btnDownload.addEventListener('click', function () { self.download(); });
        this.root.addEventListener('wheel', this.handlers.wheel, { passive: false });
        document.addEventListener('fullscreenchange', this.handlers.fullscreen);
        document.addEventListener('webkitfullscreenchange', this.handlers.fullscreen);
        document.addEventListener('keydown', this.handlers.keydown, true);
        this.root.addEventListener('pointerdown', this.handlers.pointerdown);
        this.root.addEventListener('pointermove', this.handlers.pointermove);
        this.root.addEventListener('pointerup', this.handlers.pointerup);
        this.root.addEventListener('pointercancel', this.handlers.pointercancel);
        this.root.addEventListener('dragstart', this.handlers.dragstart);
        global.addEventListener('resize', this.handlers.resize);
    };

    Lightbox.prototype.pushHistory = function () {
        try {
            var url = this.hashActive() ? this.baseUrl.split('#')[0] + this.hashFor(this.index) : undefined;
            if (this.options.fromHash) history.replaceState(history.state, '', this.baseUrl);
            history.pushState(assign({}, history.state, { lightbox: true }), '', url);
            this.historyPushed = true;
            global.addEventListener('popstate', this.handlers.popstate);
        } catch (e) {
            this.historyPushed = false;
        }
    };

    Lightbox.prototype.lockScroll = function () {
        var html = document.documentElement;
        var width = global.innerWidth - html.clientWidth;
        html.style.setProperty('--lb-scrollbar-width', width + 'px');
        html.classList.add('lb-locked');
    };

    Lightbox.prototype.unlockScroll = function () {
        var html = document.documentElement;
        html.classList.remove('lb-locked');
        html.style.removeProperty('--lb-scrollbar-width');
    };

    Lightbox.prototype.wrap = function (i) {
        return ((i % this.count) + this.count) % this.count;
    };

    Lightbox.prototype.hasPrev = function () {
        return this.count > 1 && (this.loop || this.index > 0);
    };

    Lightbox.prototype.hasNext = function () {
        return this.count > 1 && (this.loop || this.index < this.count - 1);
    };

    Lightbox.prototype.position = function (i) {
        if (i === this.index) return 0;
        if (this.jump) return i === this.jump.from ? -this.jump.dir : null;
        if (this.hasNext() && i === this.wrap(this.index + 1)) return 1;
        if (this.hasPrev() && i === this.wrap(this.index - 1)) return -1;
        return null;
    };

    Lightbox.prototype.endJump = function () {
        if (!this.jump) return;
        clearTimeout(this.jumpTimer);
        this.jump = null;
    };

    Lightbox.prototype.next = function () {
        this.endJump();
        if (this.hasNext()) this.setIndex(this.wrap(this.index + 1), 1, true);
        else this.layout(0, true);
    };

    Lightbox.prototype.prev = function () {
        this.endJump();
        if (this.hasPrev()) this.setIndex(this.wrap(this.index - 1), -1, true);
        else this.layout(0, true);
    };

    Lightbox.prototype.goTo = function (i) {
        i = this.wrap(parseInt(i, 10) || 0);
        if (i === this.index) return;
        this.endJump();
        var near = i === this.wrap(this.index + 1) ? 1 : i === this.wrap(this.index - 1) ? -1 : 0;
        if (near) return this.setIndex(i, near, true);
        var dir = i > this.index ? 1 : -1;
        var self = this;
        this.jump = { from: this.index, to: i, dir: dir };
        this.setIndex(i, dir, true);
        this.jumpTimer = setTimeout(function () {
            self.jump = null;
            if (self.root) self.layout(0, false);
        }, reducedMotion() ? 0 : (parseFloat(getComputedStyle(this.root).getPropertyValue('--_duration')) || 0.25) * 1000);
    };

    Lightbox.prototype.setIndex = function (i, direction, animate) {
        var prevIndex = this.index;
        var changed = i !== prevIndex || !this.slides[i];
        if (prevIndex !== i) this.resetZoom(false);
        if (prevIndex !== i && this.slides[prevIndex]) this.deactivate(prevIndex);
        this.index = i;

        this.load(i);
        if (this.hasNext()) this.load(this.wrap(i + 1));
        if (this.hasPrev()) this.load(this.wrap(i - 1));
        this.preload(i);

        this.layout(0, animate);
        this.activate(i);
        this.updateUi();
        if (this.playing) this.scheduleSlide();
        if (changed && prevIndex !== i) this.emit('change', { prevIndex: prevIndex, direction: direction });
    };

    Lightbox.prototype.updateUi = function () {
        var l = this.options.l10n;
        this.counter.textContent = (this.index + 1) + ' / ' + this.count;
        this.counter.setAttribute('aria-label', l.counter.replace('{index}', this.index + 1).replace('{total}', this.count));
        this.btnPrev.disabled = !this.hasPrev();
        this.btnNext.disabled = !this.hasNext();
        for (var key in this.slides) {
            this.slides[key].setAttribute('aria-hidden', String(+key !== this.index));
        }
        this.syncThumbs(this.isOpen && this.root.classList.contains('lb--open'));
        this.syncToolbar();
        this.syncHash();
    };

    Lightbox.prototype.syncToolbar = function () {
        var item = this.items[this.index];
        var slide = this.slides[this.index];
        var ready = !!slide && slide.getAttribute('data-state') === 'ready';
        var media = item.type === 'image' || item.type === 'video';
        if (this.btnZoom) this.btnZoom.hidden = !(item.type === 'image' && ready && !off(item.zoom));
        if (this.btnDownload) this.btnDownload.hidden = off(item.download) || !(customUrl(item.download) || (media && ready));
        if (this.btnShare) this.btnShare.hidden = off(item.share) || !this.shareUrl();
        this.syncZoomButton();
    };

    Lightbox.prototype.syncZoomButton = function () {
        var l = this.options.l10n;
        if (this.btnZoom) setButton(this.btnZoom, this.zoom ? ICONS.zoomOut : ICONS.zoomIn, this.zoom ? l.zoomOut : l.zoomIn);
    };

    Lightbox.prototype.hashActive = function () {
        return !!(this.options.hash && this.options.group);
    };

    Lightbox.prototype.hashFor = function (i) {
        return '#lb-' + encodeURIComponent(this.options.group) + '-' + (i + 1);
    };

    Lightbox.prototype.syncHash = function () {
        if (!this.hashActive() || !this.isOpen || (this.options.history && !this.historyPushed)) return;
        try { history.replaceState(history.state, '', this.baseUrl.split('#')[0] + this.hashFor(this.index)); } catch (e) {}
    };

    Lightbox.prototype.shareUrl = function () {
        if (this.hashActive()) return this.baseUrl.split('#')[0] + this.hashFor(this.index);
        var item = this.items[this.index];
        if (!item.src || item.type === 'inline' || item.type === 'html') return '';
        try {
            return new URL(item.src, location.href).href;
        } catch (e) {
            return item.src;
        }
    };

    Lightbox.prototype.share = function () {
        var url = this.shareUrl();
        if (!url || off(this.items[this.index].share)) return;
        var self = this;
        if (navigator.share) {
            navigator.share({ title: document.title, url: url }).catch(function () {});
            return;
        }
        copyText(url).then(function () { self.toast(self.options.l10n.copied); }, function () { self.toast(url); });
    };

    Lightbox.prototype.download = function () {
        var item = this.items[this.index];
        var url = customUrl(item.download) || item.src;
        if (!url || off(item.download)) return;
        var a = document.createElement('a');
        a.href = url;
        a.download = decodeURIComponent(cleanUrl(url).split('/').pop() || '');
        a.rel = 'noopener';
        document.body.appendChild(a);
        a.click();
        a.remove();
    };

    Lightbox.prototype.toast = function (text) {
        if (!this.root) return;
        if (!this.toastEl) {
            this.toastEl = create('div', 'lb__toast');
            this.toastEl.setAttribute('role', 'status');
            this.root.appendChild(this.toastEl);
        }
        var el = this.toastEl;
        el.textContent = text;
        el.classList.add('lb__toast--visible');
        clearTimeout(this.toastTimer);
        this.toastTimer = setTimeout(function () { el.classList.remove('lb__toast--visible'); }, 2000);
    };

    Lightbox.prototype.toggleFullscreen = function () {
        if (fsElement() === this.root) fsExit();
        else fsRequest(this.root);
    };

    Lightbox.prototype.onFullscreenChange = function () {
        if (!this.root) return;
        var on = fsElement() === this.root;
        var l = this.options.l10n;
        this.root.classList.toggle('lb--fullscreen', on);
        setButton(this.btnFull, on ? ICONS.exitFullscreen : ICONS.fullscreen, on ? l.exitFullscreen : l.fullscreen);
        for (var key in this.slides) {
            if (this.slides[key].lbPlayer) this.slides[key].lbPlayer.syncFullscreen();
        }
    };

    Lightbox.prototype.toggleSlideshow = function () {
        if (this.playing) this.stopSlideshow();
        else this.startSlideshow();
    };

    Lightbox.prototype.startSlideshow = function () {
        if (this.count < 2 || !this.root) return;
        this.playing = true;
        this.root.classList.add('lb--playing');
        setButton(this.btnSlideshow, ICONS.pause, this.options.l10n.slideshowStop);
        this.scheduleSlide();
    };

    Lightbox.prototype.stopSlideshow = function () {
        this.playing = false;
        clearTimeout(this.slideTimer);
        this.resetTimer();
        if (this.root) this.root.classList.remove('lb--playing');
        setButton(this.btnSlideshow, ICONS.play, this.options.l10n.slideshowStart);
    };

    Lightbox.prototype.resetTimer = function () {
        if (!this.timer) return;
        this.timer.style.transition = 'none';
        this.timer.style.transform = 'scaleX(0)';
    };

    Lightbox.prototype.scheduleSlide = function () {
        clearTimeout(this.slideTimer);
        this.resetTimer();
        if (!this.playing || this.zoom || !this.root) return;
        if (this.items[this.index].type === 'video') return;
        var self = this;
        var delay = Math.max(parseInt(this.options.slideshowDelay, 10) || 4000, 500);
        var bar = this.timer;
        bar.offsetWidth;
        bar.style.transition = 'transform ' + delay + 'ms linear';
        bar.style.transform = 'scaleX(1)';
        this.slideTimer = setTimeout(function () {
            if (self.hasNext()) self.next();
            else self.stopSlideshow();
        }, delay);
    };

    Lightbox.prototype.onVideoEnded = function (video) {
        var slide = this.slides[this.index];
        if (!this.playing || !slide || !slide.contains(video)) return;
        if (this.hasNext()) this.next();
        else this.stopSlideshow();
    };

    Lightbox.prototype.currentPlayer = function () {
        var slide = this.slides[this.index];
        return slide && slide.lbPlayer || null;
    };

    Lightbox.prototype.fitPlayers = function () {
        for (var key in this.slides) {
            if (this.slides[key].lbPlayer) this.slides[key].lbPlayer.fit();
        }
    };

    Lightbox.prototype.preload = function (i) {
        var n = parseInt(this.options.preload, 10) || 0;
        for (var k = 2; k <= n; k++) {
            [i + k, i - k].forEach(function (j) {
                if (!this.loop && (j < 0 || j >= this.count)) return;
                j = this.wrap(j);
                var item = this.items[j];
                if (j === i || this.preloaded[j] || item.type !== 'image' || !item.src) return;
                this.preloaded[j] = true;
                var img = new Image();
                if (item.srcset) {
                    img.srcset = item.srcset;
                    img.sizes = item.sizes || '100vw';
                }
                img.src = item.src;
            }, this);
        }
    };

    Lightbox.prototype.layout = function (offset, animate) {
        offset = offset || 0;
        this.root.classList.toggle('lb--animating', !!animate);
        for (var key in this.slides) {
            var slide = this.slides[key];
            var pos = this.position(+key);
            if (pos === null) {
                slide.hidden = true;
                continue;
            }
            var transform = 'translate3d(calc(' + (pos * 100) + '% + ' + (pos * this.gap() + offset) + 'px), 0, 0)';
            if (slide.hidden) {
                slide.hidden = false;
                slide.style.transition = 'none';
                var enter = this.jump && animate && +key === this.jump.to ? this.jump.dir : null;
                slide.style.transform = enter === null ? transform
                    : 'translate3d(calc(' + (enter * 100) + '% + ' + (enter * this.gap()) + 'px), 0, 0)';
                slide.offsetWidth;
                slide.style.transition = '';
                if (enter !== null) slide.style.transform = transform;
            } else {
                slide.style.transform = transform;
            }
        }
    };

    Lightbox.prototype.gap = function () {
        if (this._gap == null) {
            this._gap = parseFloat(getComputedStyle(this.root).getPropertyValue('--_gap')) || 0;
        }
        return this._gap;
    };

    Lightbox.prototype.slideFor = function (i) {
        if (this.slides[i]) return this.slides[i];
        var item = this.items[i];
        var slide = create('div', 'lb__slide');
        slide.setAttribute('data-type', item.type);
        if (!this.options.zoom || off(item.zoom)) slide.setAttribute('data-zoom', 'off');
        slide.setAttribute('aria-roledescription', 'slide');
        slide.hidden = true;
        var content = create('div', 'lb__content');
        slide.appendChild(content);
        if (item.caption) {
            var caption = create('div', 'lb__caption');
            caption.innerHTML = item.caption;
            slide.appendChild(caption);
        }
        this.stage.appendChild(slide);
        this.slides[i] = slide;
        return slide;
    };

    Lightbox.prototype.load = function (i) {
        var slide = this.slideFor(i);
        if (slide.getAttribute('data-state')) return;
        var item = this.items[i];
        var lazy = item.type === 'iframe' || item.type === 'video';
        if (lazy && i !== this.index) return;

        var content = slide.querySelector('.lb__content');
        var self = this;
        slide.setAttribute('data-state', 'loading');
        slide.classList.add('is-loading');
        content.insertAdjacentHTML('beforeend', ICONS.loader);

        var done = function () {
            if (slide.getAttribute('data-state') !== 'loading') return;
            slide.setAttribute('data-state', 'ready');
            slide.classList.remove('is-loading');
            var loader = content.querySelector('.lb__loader');
            if (loader) loader.remove();
            if (i === self.index && self.root) self.syncToolbar();
            self.emit('load', { index: i, item: item, slide: slide });
        };
        var fail = function () {
            if (slide.getAttribute('data-state') !== 'loading') return;
            slide.setAttribute('data-state', 'error');
            slide.classList.remove('is-loading');
            content.innerHTML = '';
            content.appendChild(create('div', 'lb__error', '')).textContent = self.options.l10n.error;
            self.emit('error', { index: i, item: item, slide: slide });
        };

        var render = this['render_' + item.type] || this.render_image;
        render.call(this, item, content, done, fail);
    };

    Lightbox.prototype.render_image = function (item, content, done, fail) {
        var img = new Image();
        img.className = 'lb__media lb__image';
        img.alt = item.alt || '';
        img.draggable = false;
        img.decoding = 'async';
        if (item.srcset) {
            img.srcset = item.srcset;
            img.sizes = item.sizes || '100vw';
        }
        var placeholder = null;
        if (item.thumb && item.thumb !== item.src) {
            placeholder = new Image();
            placeholder.className = 'lb__placeholder';
            placeholder.alt = '';
            placeholder.draggable = false;
            placeholder.src = item.thumb;
            content.appendChild(placeholder);
        }
        var finish = function () {
            if (placeholder) placeholder.remove();
            done();
        };
        img.onload = function () {
            var ready = img.decode ? img.decode().catch(function () {}) : Promise.resolve();
            ready.then(finish);
        };
        img.onerror = fail;
        img.src = item.src;
        content.appendChild(img);
        if (img.complete && img.naturalWidth) {
            img.onload = null;
            finish();
        }
    };

    Lightbox.prototype.render_video = function (item, content, done, fail) {
        var self = this;
        var v = this.options.video;
        var saved = readVolume();
        var video = document.createElement('video');
        video.className = 'lb__media lb__video';
        video.playsInline = true;
        video.setAttribute('playsinline', '');
        video.preload = 'metadata';
        video.muted = !!(v.muted || v.autoplayMuted || (saved && saved.muted));
        if (saved && saved.volume >= 0 && saved.volume <= 1) video.volume = saved.volume;
        if (v.controlsList) video.setAttribute('controlslist', v.controlsList);
        video.addEventListener('ended', function () { self.onVideoEnded(video); });
        if (item.poster) video.poster = item.poster;
        var source = document.createElement('source');
        source.src = item.src;
        var mime = videoMime(item.src);
        if (mime) source.type = mime;
        source.addEventListener('error', fail);
        video.addEventListener('error', fail);
        video.addEventListener('loadedmetadata', done);
        video.appendChild(source);
        if (v.customControls) {
            video.className = 'lb__video';
            var player = create('div', 'lb__media lb__player');
            player.appendChild(video);
            content.appendChild(player);
            content.parentNode.lbPlayer = new Player(this, player, video, item);
        } else {
            video.controls = true;
            content.appendChild(video);
        }
        if (item.poster) setTimeout(done, 0);
    };

    Lightbox.prototype.render_iframe = function (item, content, done) {
        var frame = create('div', 'lb__media lb__frame');
        var iframe = document.createElement('iframe');
        iframe.src = embedUrl(item.src) || item.src;
        iframe.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media; clipboard-write';
        iframe.allowFullscreen = true;
        iframe.setAttribute('frameborder', '0');
        iframe.addEventListener('load', done);
        frame.appendChild(iframe);
        content.appendChild(frame);
    };

    Lightbox.prototype.render_inline = function (item, content, done, fail) {
        var box = create('div', 'lb__media lb__inline');
        if (item.src && item.src.charAt(0) === '#') {
            var node = null;
            try { node = document.querySelector(item.src); } catch (e) { node = null; }
            if (!node) return fail();
            var placeholder = document.createComment('lightbox');
            var hidden = node.hidden;
            var display = node.style.display;
            node.parentNode.insertBefore(placeholder, node);
            node.hidden = false;
            if (display === 'none') node.style.display = '';
            box.appendChild(node);
            this.restores.push(function () {
                node.hidden = hidden;
                node.style.display = display;
                if (placeholder.parentNode) placeholder.parentNode.replaceChild(node, placeholder);
            });
        } else if (item.el) {
            box.classList.add('lb__inline--plain');
            Array.prototype.forEach.call(item.el.childNodes, function (child) {
                box.appendChild(child.cloneNode(true));
            });
        } else {
            return fail();
        }
        content.appendChild(box);
        done();
    };

    Lightbox.prototype.render_html = function (item, content, done) {
        var box = create('div', 'lb__media lb__inline');
        if (item.html instanceof Node) box.appendChild(item.html);
        else box.innerHTML = String(item.html);
        content.appendChild(box);
        done();
    };

    Lightbox.prototype.activate = function (i) {
        var item = this.items[i];
        var slide = this.slides[i];
        if (!slide) return;
        if (slide.lbPlayer) {
            slide.lbPlayer.fit();
            if (this.options.video.autoplay) slide.lbPlayer.play();
        } else if (item.type === 'video' && this.options.video.autoplay) {
            var video = slide.querySelector('video');
            if (video) {
                var playing = video.play();
                if (playing && playing.catch) playing.catch(function () {});
            }
        }
    };

    Lightbox.prototype.deactivate = function (i) {
        var item = this.items[i];
        var slide = this.slides[i];
        if (!slide) return;
        slide.querySelectorAll('video, audio').forEach(function (media) { media.pause(); });
        if (slide.lbPlayer) {
            slide.lbPlayer.destroy();
            slide.lbPlayer = null;
        }
        if (item.type === 'iframe' || item.type === 'video') {
            var content = slide.querySelector('.lb__content');
            content.innerHTML = '';
            slide.removeAttribute('data-state');
            slide.classList.remove('is-loading');
        }
    };

    Lightbox.prototype.focusables = function () {
        return Array.prototype.filter.call(this.root.querySelectorAll(FOCUSABLE), function (el) {
            return el.offsetParent !== null && !el.closest('[hidden], [aria-hidden="true"]');
        });
    };

    Lightbox.prototype.onKeydown = function (e) {
        if (this.isClosing || current !== this) return;
        var tag = e.target && e.target.tagName;
        var typing = (tag === 'INPUT' && e.target.type !== 'range') || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target && e.target.isContentEditable);

        if (e.key === 'Escape') {
            e.preventDefault();
            e.stopPropagation();
            this.close();
            return;
        }
        if (e.key === 'Tab') {
            var list = this.focusables();
            if (!list.length) {
                e.preventDefault();
                return;
            }
            var first = list[0];
            var last = list[list.length - 1];
            var active = document.activeElement;
            if (e.shiftKey && (active === first || active === this.root || !this.root.contains(active))) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && (active === last || !this.root.contains(active))) {
                e.preventDefault();
                first.focus();
            }
            return;
        }
        if (!this.options.keyboard || typing) return;
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        var player = this.currentPlayer();
        if (player) {
            var inPlayer = player.root.contains(e.target);
            if ((e.code === 'Space' && tag !== 'BUTTON') || e.code === 'KeyK') {
                e.preventDefault();
                player.toggle();
                return;
            }
            if (e.code === 'KeyM') {
                e.preventDefault();
                player.setMuted(!player.video.muted);
                return;
            }
            if (e.code === 'KeyF') {
                e.preventDefault();
                player.toggleFullscreen();
                return;
            }
            if (inPlayer && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
                e.preventDefault();
                player.skip(e.key === 'ArrowLeft' ? -5 : 5);
                return;
            }
        }
        if (e.key === '+' || e.key === '=' || e.key === '-') {
            e.preventDefault();
            this.zoomBy(e.key === '-' ? 1 / 1.5 : 1.5);
            return;
        }
        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            this.prev();
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            this.next();
        }
    };

    Lightbox.prototype.onPointerDown = function (e) {
        if (this.isClosing) return;
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        this.points[e.pointerId] = { x: e.clientX, y: e.clientY };
        this.pointerType = e.pointerType;
        if (this.pointer) {
            if (e.pointerType === 'touch' && Object.keys(this.points).length === 2) this.startPinch();
            return;
        }
        this.stopInertia();
        if (this.jump) {
            this.endJump();
            this.layout(0, false);
        }
        var inInline = !!e.target.closest('.lb__inline');
        this.pointer = {
            id: e.pointerId,
            x: e.clientX,
            y: e.clientY,
            dx: 0,
            dy: 0,
            t: performance.now(),
            axis: null,
            target: e.target,
            noDrag: !!e.target.closest(NO_DRAG),
            noVertical: inInline,
            zoom: this.zoom ? { x: this.zoom.x, y: this.zoom.y } : null,
            samples: []
        };
    };

    Lightbox.prototype.onPointerMove = function (e) {
        var point = this.points[e.pointerId];
        if (point) {
            point.x = e.clientX;
            point.y = e.clientY;
        }
        var p = this.pointer;
        if (!p) return;
        if (p.axis === 'pinch') {
            this.movePinch();
            return;
        }
        if (p.id !== e.pointerId) return;
        p.dx = e.clientX - p.x;
        p.dy = e.clientY - p.y;

        if (!p.axis) {
            if (Math.abs(p.dx) < 8 && Math.abs(p.dy) < 8) return;
            if (p.noDrag) {
                p.axis = 'none';
                return;
            }
            var horizontal = Math.abs(p.dx) > Math.abs(p.dy);
            if (p.zoom && this.zoom) p.axis = 'pan';
            else if (horizontal && this.count > 1) p.axis = 'x';
            else if (!horizontal && this.options.swipeToClose && !p.noVertical) p.axis = 'y';
            else p.axis = 'none';
            if (p.axis !== 'none') {
                this.root.classList.add('lb--dragging');
                try { this.root.setPointerCapture(p.id); } catch (err) {}
            }
        }

        if (p.axis === 'pan') {
            var now = performance.now();
            p.samples.push({ t: now, x: e.clientX, y: e.clientY });
            while (p.samples.length > 2 && now - p.samples[0].t > 100) p.samples.shift();
            this.zoom.x = p.zoom.x + p.dx;
            this.zoom.y = p.zoom.y + p.dy;
            this.applyZoom(false);
        } else if (p.axis === 'x') {
            var dx = p.dx;
            if ((dx > 0 && !this.hasPrev()) || (dx < 0 && !this.hasNext())) dx = dx / 3;
            this.layout(dx, false);
        } else if (p.axis === 'y') {
            var slide = this.slides[this.index];
            var progress = Math.min(Math.abs(p.dy) / (this.root.clientHeight * 0.5), 1);
            if (slide) slide.style.transform = 'translate3d(0, ' + p.dy + 'px, 0)';
            this.root.style.setProperty('--_drag-fade', String(1 - progress * 0.8));
        }
    };

    Lightbox.prototype.onPointerUp = function (e) {
        delete this.points[e.pointerId];
        var p = this.pointer;
        if (!p) return;
        if (p.axis === 'pinch') {
            this.pointer = null;
            this.root.classList.remove('lb--dragging');
            this.endPinch();
            return;
        }
        if (p.id !== e.pointerId) return;
        this.pointer = null;
        this.root.classList.remove('lb--dragging');
        var dt = Math.max(performance.now() - p.t, 1);

        if (p.axis === 'pan') {
            this.fling(p.samples);
            return;
        }
        if (p.axis === 'none') return;
        if (p.axis === 'x') {
            var vx = p.dx / dt;
            var threshold = Math.min(80, this.root.clientWidth * 0.15);
            if ((p.dx < -threshold || vx < -0.4) && this.hasNext()) this.next();
            else if ((p.dx > threshold || vx > 0.4) && this.hasPrev()) this.prev();
            else this.layout(0, true);
            return;
        }
        if (p.axis === 'y') {
            var vy = p.dy / dt;
            if (Math.abs(p.dy) > 120 || Math.abs(vy) > 0.5) {
                this.close({ swipe: p.dy });
            } else {
                this.root.style.removeProperty('--_drag-fade');
                this.layout(0, true);
            }
            return;
        }
        if (!p.axis) this.onRelease(p, e);
    };

    Lightbox.prototype.onRelease = function (p, e) {
        if (p.target.closest('.lb__btn, .lb__thumbs, .lb__toast')) return;
        var now = performance.now();
        var last = this.lastTap;
        var image = this.zoomTarget(p.target);
        clearTimeout(this.uiTimer);
        this.lastTap = image ? { t: now, x: e.clientX, y: e.clientY } : null;
        if (image && last && now - last.t < 300 && Math.abs(e.clientX - last.x) < 30 && Math.abs(e.clientY - last.y) < 30) {
            this.lastTap = null;
            var max = this.maxZoom();
            var z = this.zoom;
            if (!z) this.zoomTo(Math.min(2, max), e.clientX, e.clientY, true);
            else if (z.scale < max - 0.01) this.zoomTo(Math.min(z.scale * 2, max), e.clientX, e.clientY, true);
            else this.resetZoom(true);
            return;
        }
        if (this.zoom && !image) {
            this.resetZoom(true);
            return;
        }
        if (this.zoom && image && this.root.classList.contains('lb--immersive')) {
            var self = this;
            this.uiTimer = setTimeout(function () {
                if (self.root) self.root.classList.toggle('lb--ui');
            }, 300);
            return;
        }
        this.onTap(p.target);
    };

    Lightbox.prototype.zoomTarget = function (target) {
        if (!target || !target.closest) return null;
        var img = target.closest('.lb__image');
        return img && img === this.currentImage() ? img : null;
    };

    Lightbox.prototype.currentImage = function () {
        if (!this.options.zoom || off(this.items[this.index].zoom)) return null;
        var slide = this.slides[this.index];
        if (!slide || slide.getAttribute('data-state') !== 'ready') return null;
        return slide.querySelector('.lb__image');
    };

    Lightbox.prototype.maxZoom = function () {
        return Math.max(parseFloat(this.options.zoomMax) || 4, 1);
    };

    Lightbox.prototype.beginZoom = function (img) {
        img.style.transition = 'none';
        img.style.transform = 'none';
        var r = img.getBoundingClientRect();
        img.style.transition = '';
        if (!r.width || !r.height) {
            img.style.transform = '';
            return null;
        }
        this.zoom = { img: img, scale: 1, ox: r.left + r.width / 2, oy: r.top + r.height / 2, w: r.width, h: r.height, x: 0, y: 0 };
        this.root.classList.add('lb--zoomed');
        this.root.classList.toggle('lb--immersive', this.pointerType === 'touch');
        this.root.classList.remove('lb--ui');
        clearTimeout(this.slideTimer);
        this.resetTimer();
        return this.zoom;
    };

    Lightbox.prototype.zoomTo = function (scale, cx, cy, animate) {
        var img = this.currentImage();
        if (!img) return;
        var z = this.zoom || this.beginZoom(img);
        if (!z) return;
        scale = Math.min(Math.max(scale, 1), this.maxZoom());
        if (scale <= 1.001) {
            this.resetZoom(animate);
            return;
        }
        var qx = (cx - z.ox - z.x) / z.scale;
        var qy = (cy - z.oy - z.y) / z.scale;
        z.scale = scale;
        z.x = cx - z.ox - qx * scale;
        z.y = cy - z.oy - qy * scale;
        this.applyZoom(animate);
        this.syncZoomButton();
        this.emit('zoom', { scale: scale });
    };

    Lightbox.prototype.zoomBy = function (factor) {
        if (!this.currentImage()) return;
        var r = this.stage.getBoundingClientRect();
        this.stopInertia();
        this.zoomTo((this.zoom ? this.zoom.scale : 1) * factor, r.left + r.width / 2, r.top + r.height / 2, true);
    };

    Lightbox.prototype.toggleZoom = function () {
        if (this.zoom) this.resetZoom(true);
        else this.zoomBy(2);
    };

    Lightbox.prototype.onWheel = function (e) {
        if (this.isClosing || !this.currentImage()) return;
        if (e.target.closest('.lb__inline, .lb__thumbs, .lb__caption, .lb__player, .lb__frame')) return;
        if (!this.zoom && !e.target.closest('.lb__image')) return;
        e.preventDefault();
        var dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1);
        var factor = Math.exp(-dy * (e.ctrlKey ? 0.01 : 0.0015));
        this.stopInertia();
        this.zoomTo((this.zoom ? this.zoom.scale : 1) * factor, e.clientX, e.clientY, false);
    };

    Lightbox.prototype.pinchPoints = function () {
        var ids = Object.keys(this.points);
        return ids.length < 2 ? null : [this.points[ids[0]], this.points[ids[1]]];
    };

    Lightbox.prototype.startPinch = function () {
        var p = this.pointer;
        var img = this.currentImage();
        var pts = this.pinchPoints();
        if (!p || !img || !pts) return;
        if (p.axis === 'x' || p.axis === 'y') {
            this.root.style.removeProperty('--_drag-fade');
            this.layout(0, true);
        }
        var z = this.zoom || this.beginZoom(img);
        if (!z) return;
        var mx = (pts[0].x + pts[1].x) / 2;
        var my = (pts[0].y + pts[1].y) / 2;
        p.axis = 'pinch';
        p.pinch = {
            d: Math.max(Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y), 1),
            s: z.scale,
            qx: (mx - z.ox - z.x) / z.scale,
            qy: (my - z.oy - z.y) / z.scale
        };
        this.root.classList.add('lb--dragging');
        for (var id in this.points) {
            try { this.root.setPointerCapture(+id); } catch (err) {}
        }
    };

    Lightbox.prototype.movePinch = function () {
        var z = this.zoom;
        var pts = this.pinchPoints();
        if (!z || !pts) return;
        var pinch = this.pointer.pinch;
        var d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        var scale = Math.min(Math.max(pinch.s * d / pinch.d, 0.6), this.maxZoom() * 1.25);
        var mx = (pts[0].x + pts[1].x) / 2;
        var my = (pts[0].y + pts[1].y) / 2;
        z.scale = scale;
        z.x = mx - z.ox - pinch.qx * scale;
        z.y = my - z.oy - pinch.qy * scale;
        this.applyZoom(false, true);
    };

    Lightbox.prototype.endPinch = function () {
        var z = this.zoom;
        if (!z) return;
        if (z.scale < 1.05) {
            this.resetZoom(true);
            return;
        }
        z.scale = Math.min(z.scale, this.maxZoom());
        this.applyZoom(true);
        this.syncZoomButton();
        this.emit('zoom', { scale: z.scale });
    };

    Lightbox.prototype.fling = function (samples) {
        if (!this.zoom || samples.length < 2) return;
        var a = samples[0];
        var b = samples[samples.length - 1];
        var dt = b.t - a.t;
        if (dt <= 0 || performance.now() - b.t > 80 || reducedMotion()) return;
        var vx = (b.x - a.x) / dt;
        var vy = (b.y - a.y) / dt;
        if (Math.hypot(vx, vy) < 0.25) return;
        var self = this;
        var last = performance.now();
        var step = function (now) {
            var z = self.zoom;
            if (!z) return;
            var ms = Math.min(Math.max(now - last, 1), 32);
            last = now;
            var tx = z.x + vx * ms;
            var ty = z.y + vy * ms;
            z.x = tx;
            z.y = ty;
            self.applyZoom(false);
            if (Math.abs(z.x - tx) > 0.5) vx = 0;
            if (Math.abs(z.y - ty) > 0.5) vy = 0;
            var decay = Math.pow(0.94, ms / 16);
            vx *= decay;
            vy *= decay;
            if (Math.hypot(vx, vy) < 0.02) {
                self.inertia = null;
                return;
            }
            self.inertia = requestAnimationFrame(step);
        };
        this.inertia = requestAnimationFrame(step);
    };

    Lightbox.prototype.stopInertia = function () {
        if (this.inertia) cancelAnimationFrame(this.inertia);
        this.inertia = null;
    };

    Lightbox.prototype.clampZoom = function () {
        var z = this.zoom;
        var area = this.stage.getBoundingClientRect();
        var w = z.w * z.scale;
        var h = z.h * z.scale;
        var clamp = function (t, o, size, start, length) {
            if (size <= length) return start + length / 2 - o;
            var min = start + length - o - size / 2;
            var max = start - o + size / 2;
            return Math.min(Math.max(t, min), max);
        };
        z.x = clamp(z.x, z.ox, w, area.left, area.width);
        z.y = clamp(z.y, z.oy, h, area.top, area.height);
    };

    Lightbox.prototype.applyZoom = function (animate, free) {
        var z = this.zoom;
        if (!z) return;
        if (!free) this.clampZoom();
        this.root.classList.toggle('lb--zoom-animating', !!animate);
        z.img.style.transform = 'translate3d(' + z.x + 'px, ' + z.y + 'px, 0) scale(' + z.scale + ')';
    };

    Lightbox.prototype.resetZoom = function (animate) {
        this.stopInertia();
        var z = this.zoom;
        if (!z) return;
        this.zoom = null;
        this.lastTap = null;
        if (this.root) {
            this.root.classList.toggle('lb--zoom-animating', !!animate);
            this.root.classList.remove('lb--zoomed', 'lb--immersive', 'lb--ui');
        }
        clearTimeout(this.uiTimer);
        z.img.style.transform = '';
        this.syncZoomButton();
        this.emit('zoom', { scale: 1 });
        if (this.playing && !this.isClosing) this.scheduleSlide();
    };

    Lightbox.prototype.onPointerCancel = function (e) {
        delete this.points[e.pointerId];
        var p = this.pointer;
        if (!p) return;
        this.pointer = null;
        this.root.classList.remove('lb--dragging');
        if (p.axis === 'pinch') {
            this.endPinch();
            return;
        }
        this.root.style.removeProperty('--_drag-fade');
        this.layout(0, true);
    };

    Lightbox.prototype.onTap = function (target) {
        if (!this.options.closeOnBackdrop) return;
        if (target.closest('.lb__btn, .lb__thumbs, .lb__media, .lb__caption, .lb__error, .lb__counter')) return;
        this.close();
    };

    Lightbox.prototype.close = function (opts) {
        if (!this.isOpen || this.isClosing) return;
        opts = opts || {};
        this.isClosing = true;
        this.stopSlideshow();
        this.resetZoom(false);
        var full = fsElement();
        if (full && this.root.contains(full)) fsExit();
        this.emit('beforeClose');

        var root = this.root;
        var slide = this.slides[this.index];
        if (this.slides) {
            for (var key in this.slides) {
                this.slides[key].querySelectorAll('video, audio').forEach(function (media) { media.pause(); });
            }
        }
        if (opts.swipe && slide) {
            root.classList.add('lb--animating');
            slide.style.transform = 'translate3d(0, ' + (opts.swipe > 0 ? 1 : -1) * root.clientHeight * 0.4 + 'px, 0)';
        } else if (!full) {
            var source = this.morphSource(this.index);
            var img = source && this.morphTarget();
            if (img) {
                img.style.transition = 'none';
                img.style.transform = 'none';
                var to = morphStyle(source, img);
                if (to) {
                    img.style.transform = MORPH_REST.transform;
                    img.style.clipPath = MORPH_REST.clip;
                    root.classList.add('lb--morph');
                    img.offsetWidth;
                    img.style.transition = '';
                    img.style.transform = to.transform;
                    img.style.clipPath = to.clip;
                } else {
                    img.style.transition = '';
                    img.style.transform = '';
                }
            }
        }
        root.classList.remove('lb--open');
        root.classList.add('lb--closing');

        var self = this;
        setTimeout(function () { self.destroy(); }, this.duration());
    };

    Lightbox.prototype.destroy = function () {
        if (!this.isOpen) return;
        this.isOpen = false;
        this.endJump();
        var h = this.handlers;
        document.removeEventListener('keydown', h.keydown, true);
        global.removeEventListener('popstate', h.popstate);
        global.removeEventListener('resize', h.resize);
        document.removeEventListener('fullscreenchange', h.fullscreen);
        document.removeEventListener('webkitfullscreenchange', h.fullscreen);
        this.stopSlideshow();
        this.stopInertia();
        clearTimeout(this.toastTimer);
        for (var key in this.slides) {
            if (this.slides[key].lbPlayer) this.slides[key].lbPlayer.destroy();
        }
        if (!this.options.history && this.hashActive()) {
            try { history.replaceState(history.state, '', this.baseUrl); } catch (e) {}
        }

        if (this.historyPushed) {
            this.historyPushed = false;
            try { history.back(); } catch (e) {}
        }

        this.restores.forEach(function (fn) { fn(); });
        this.restores = [];
        if (this.root && this.root.parentNode) this.root.parentNode.removeChild(this.root);
        this.unlockScroll();
        if (current === this) current = null;

        var focusTarget = this.items[this.index] && this.items[this.index].el;
        if (!focusTarget || !document.contains(focusTarget)) focusTarget = this.lastFocus;
        if (focusTarget && focusTarget.focus) {
            try { focusTarget.focus({ preventScroll: true }); } catch (e) {}
        }

        this.emit('close');
        this.slides = {};
        this.root = null;
    };

    function collectGroup(el, selector, attr) {
        var group = el.getAttribute(attr);
        if (!group) return [el];
        var list = Array.prototype.filter.call(document.querySelectorAll(selector), function (node) {
            return node.getAttribute(attr) === group && !isIgnored(node);
        });
        return list.indexOf(el) === -1 ? [el] : list;
    }

    var api = {
        bind: function (selector, options) {
            selector = selector || '[data-lightbox]';
            options = options || {};
            var attr = options.groupAttr || (selector.match(/\[([\w-]+)/) || [])[1] || 'data-lightbox';
            var handler = function (e) {
                if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                var el = e.target.closest && e.target.closest(selector);
                if (!el || el.closest('.lb')) return;
                e.preventDefault();
                var els = collectGroup(el, selector, attr);
                api.open(els, assign({}, options, { startIndex: els.indexOf(el), group: el.getAttribute(attr) || '' }));
            };
            var fromHash = function () {
                var m = location.hash.match(/^#lb-(.+)-(\d+)$/);
                if (!m || current) return;
                var group;
                try { group = decodeURIComponent(m[1]); } catch (e) { return; }
                var els = Array.prototype.filter.call(document.querySelectorAll(selector), function (node) {
                    return node.getAttribute(attr) === group && !isIgnored(node);
                });
                var el = els[parseInt(m[2], 10) - 1];
                if (el) api.open(els, assign({}, options, { startIndex: els.indexOf(el), group: group, fromHash: true }));
            };
            document.addEventListener('click', handler);
            bindings.push({ selector: selector, handler: handler });
            if (options.hash != null ? options.hash : DEFAULTS.hash) {
                if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fromHash);
                else setTimeout(fromHash, 0);
            }
            return api;
        },
        unbind: function (selector) {
            bindings = bindings.filter(function (b) {
                if (selector && b.selector !== selector) return true;
                document.removeEventListener('click', b.handler);
                return false;
            });
            return api;
        },
        open: function (items, options) {
            if (!Array.isArray(items)) items = items instanceof NodeList ? Array.prototype.slice.call(items) : [items];
            return new Lightbox(items, options).open();
        },
        close: function () {
            if (current) current.close();
        },
        getInstance: function () {
            return current;
        },
        defaults: DEFAULTS,
        l10n: L10N,
        Lightbox: Lightbox
    };

    global.Lightbox = api;
})(window);
