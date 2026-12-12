import { motionArt, motionReferenceFrames, particleDemo, studyEngine, createStudies, } from './atlas.js';
import { sceneColors } from './scene.js';
import { drawLight } from './light.js';
const lights = ['sphere', 'silk', 'atom', 'aurora', 'ocean', 'warp'];
export const motionIds = Object.freeze([
    ...lights,
    ...Array.from({ length: 39 }, (_, i) => 'A' + String(i + 1).padStart(2, '0')),
    ...Object.keys(studyEngine.demos).map((n) => 'C' + n),
    ...particleDemo.sample.slice(1).map((_, i) => 'P' + String(i + 1).padStart(2, '0')),
]);
/** Mount into an empty node. Normalized progress is in [0,1]. Dispose on unmount. */
export function mountMotion(host, id, options = {}) {
    if (!motionIds.includes(id))
        throw new RangeError('Unknown motion ' + id);
    const colors = sceneColors(options);
    const pane = document.createElement('div'), media = matchMedia('(prefers-reduced-motion: reduce)');
    const study = id.startsWith('C'), svg = id.startsWith('A'), particle = id.startsWith('P');
    const key = id.slice(1), n = Number(key), mode = options.before ? 'before' : 'after';
    const baseDuration = study
        ? studyEngine.duration
        : particle
            ? particleDemo.durations[n]
            : svg
                ? 2.4
                : 12;
    const duration = options.duration && options.duration > 0 ? options.duration / 1000 : baseDuration;
    const reverse = options.direction === 'reverse';
    const amount = Number.isFinite(options.amount)
        ? Math.min(1.5, Math.max(0.1, options.amount / 100))
        : 1;
    const speed = Number.isFinite(options.speed) ? Math.max(0, options.speed) : 1;
    const limit = (v) => Math.max(0, Math.min(1, v));
    let t = limit(options.progress ??
        (particle ? particleDemo.sample[n] : (motionReferenceFrames[id] ?? (study ? 0.3 : 0.42))));
    let run = options.running ?? !media.matches, visible = false, frame = 0, last = 0, point;
    const trail = [];
    pane.style.cssText =
        'width:100%;position:relative;overflow:hidden;isolation:isolate;aspect-ratio:' +
            (study ? '8/5' : svg || particle ? '15/8' : '5/3');
    pane.style.background = colors.haze;
    pane.style.color = colors.ink;
    pane.style.fontFamily = colors.font;
    for (const [key, value] of Object.entries(colors)) {
        if (typeof value === 'string')
            pane.style.setProperty('--' + key, value);
    }
    pane.style.setProperty('--radius', colors.radius + 'px');
    pane.style.setProperty('--panel', colors.panel + 'px');
    pane.style.setProperty('--scene', 'radial-gradient(ellipse at 85% 12%, ' + colors.soft + ', ' + colors.haze + ' 74%)');
    pane.style.setProperty('--lift', '0 10px 24px -12px ' + colors.deep + '38');
    host.append(pane);
    let draw, cleanup = () => { };
    if (study) {
        const engine = createStudies(colors);
        const shadow = pane.attachShadow({ mode: 'open' });
        shadow.innerHTML =
            '<style>:host{font:16px/normal var(--font)}*{box-sizing:border-box;margin:0;padding:0}button{font:inherit}#art{position:absolute;inset:0;overflow:hidden;display:flex;align-items:center;justify-content:center;width:560px;height:350px;transform-origin:left top}:focus-visible{outline:3px solid var(--accent);outline-offset:2px}@media(prefers-reduced-motion:reduce){*{transition:none!important}}</style><div id="art"></div>';
        const art = shadow.querySelector('#art');
        const result = engine.demos[key](art), tick = typeof result === 'function' ? result : result.tick;
        const resize = () => {
            art.style.transform = 'scale(' + pane.clientWidth / 560 + ')';
        };
        const observer = new ResizeObserver(resize);
        observer.observe(pane);
        resize();
        if (['1.7', '8.1', '8.3'].includes(key))
            for (const el of art.querySelectorAll('[data-interactive]')) {
                el.setAttribute('role', 'button');
                el.tabIndex = 0;
                if (!el.textContent?.trim())
                    el.setAttribute('aria-label', engine.hints[key] || '切换');
                el.onkeydown = (e) => {
                    if (['Enter', ' '].includes(e.key)) {
                        e.preventDefault();
                        el.click();
                    }
                };
            }
        draw = () => tick(engine.time(key, t * baseDuration, mode), mode);
        cleanup = () => {
            observer.disconnect();
            if (typeof result !== 'function')
                result.destroy?.();
        };
    }
    else if (svg) {
        draw = () => {
            pane.innerHTML = motionArt(id, t, point && [point[0] * 360, point[1] * 192], colors);
        };
    }
    else {
        const canvas = document.createElement('canvas');
        canvas.width = options.low ? 480 : 960;
        canvas.height = canvas.width * (particle ? 256 / 480 : 0.6);
        canvas.style.cssText = 'display:block;width:100%';
        pane.append(canvas);
        draw = () => {
            if (!particle)
                return drawLight(canvas, id, t, !!options.low, point, colors, amount);
            const cursor = point && [480 * point[0], 256 * point[1]];
            if (id === 'P06' && cursor) {
                trail.push(cursor);
                if (trail.length > 38)
                    trail.shift();
            }
            particleDemo.paint(canvas, n, t, !!options.low, cursor, trail, colors, amount);
        };
    }
    const update = () => {
        draw();
        options.onProgress?.(t);
    };
    const schedule = () => {
        if (!frame && run && speed > 0 && visible && !document.hidden)
            frame = requestAnimationFrame(loop);
    };
    function loop(now) {
        frame = 0;
        if (last === 0)
            last = now;
        if (now - last >= (options.low ? 48 : 30)) {
            const next = t + ((reverse ? -1 : 1) * Math.min(100, now - last) * speed) / 1000 / duration;
            if (options.loop === false && (reverse ? next <= 0 : next >= 1)) {
                run = false;
                t = reverse ? 0 : 1;
                update();
                options.onFinish?.();
                return;
            }
            t = ((next % 1) + 1) % 1;
            last = now;
            update();
        }
        schedule();
    }
    const stop = () => {
        cancelAnimationFrame(frame);
        last = frame = 0;
    };
    const sync = () => {
        stop();
        schedule();
    };
    const play = (value) => {
        run = value;
        sync();
    };
    const reduced = () => {
        if (media.matches)
            play(false);
        else if (options.running === undefined)
            play(true);
    };
    const seek = (progress) => {
        t = limit(progress);
        last = 0;
        update();
    };
    const position = (e) => {
        const b = pane.getBoundingClientRect();
        point = [limit((e.clientX - b.left) / b.width), limit((e.clientY - b.top) / b.height)];
    };
    if (!study) {
        pane.onpointerdown = (e) => {
            position(e);
            seek(['P07', 'P08', 'A39', 'A04'].includes(id) && run ? 0 : t);
        };
        if (lights.includes(id) || ['P05', 'P06'].includes(id)) {
            pane.onpointermove = (e) => {
                position(e);
                if (!run)
                    draw();
            };
            pane.onpointerleave = () => {
                point = undefined;
                trail.length = 0;
                if (!run)
                    draw();
            };
        }
    }
    const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
    });
    observer.observe(pane);
    document.addEventListener('visibilitychange', sync);
    media.addEventListener('change', reduced);
    update();
    return {
        play,
        seek,
        destroy() {
            run = false;
            stop();
            observer.disconnect();
            document.removeEventListener('visibilitychange', sync);
            media.removeEventListener('change', reduced);
            cleanup();
            pane.remove();
        },
    };
}
