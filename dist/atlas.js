import { sceneColors } from "./scene.js"
export { motionArt, motionReferenceFrames } from "./illustrations.js"
/* Foldlight studies. Adapted interaction math, shaders and timelines.
MIT License

Copyright (c) 2026 Continuity Craft Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
function createStudies(palette) {
  // continuity-craft-original/src/demos/math.js
  function cubicBezier(x1, y1, x2, y2) {
    const sx = (t) => ((1 - 3 * x2 + 3 * x1) * t + (3 * x2 - 6 * x1)) * t * t + 3 * x1 * t;
    const sy = (t) => ((1 - 3 * y2 + 3 * y1) * t + (3 * y2 - 6 * y1)) * t * t + 3 * y1 * t;
    const dx = (t) => (3 * (1 - 3 * x2 + 3 * x1) * t + 2 * (3 * x2 - 6 * x1)) * t + 3 * x1;
    return (x) => {
      if (x <= 0) return 0;
      if (x >= 1) return 1;
      let t = x;
      for (let i = 0; i < 6; i++) {
        const err = sx(t) - x, d = dx(t);
        if (Math.abs(err) < 1e-5 || Math.abs(d) < 1e-6) break;
        t -= err / d;
      }
      return sy(Math.max(0, Math.min(1, t)));
    };
  }
  var easeApple = cubicBezier(0.32, 0.72, 0, 1);
  var easeSpring = cubicBezier(0.2, 1.16, 0.34, 1);
  var lerp = (a, b, t) => a + (b - a) * t;
  var clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
  var smoothstep = (a, b, x) => {
    const t = clamp((x - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
  };
  function openHoldClose(t, s, od, cs, cd) {
    if (t < s) return 0;
    if (t < s + od) return easeApple((t - s) / od);
    if (t < cs) return 1;
    if (t < cs + cd) return 1 - easeApple((t - cs) / cd);
    return 0;
  }
  var STAGE_W = 560;
  var STAGE_H = 350;
  var MAC_CURSOR_WHITE = `<svg width="20" height="22" viewBox="0 0 24 26" fill="none" style="position:absolute;pointer-events:none;z-index:20;filter:drop-shadow(0 4px 8px rgba(0,0,0,0.45))"><path d="M2 2L2 21L7.3 15.8L11.2 23.8L14.3 22.3L10.4 14.3L17.8 14.3L2 2Z" fill="#FFFFFF" stroke="#0D0D0F" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
  var MAC_CURSOR_DARK = `<svg width="20" height="22" viewBox="0 0 24 26" fill="none" style="position:absolute;pointer-events:none;z-index:20;filter:drop-shadow(0 4px 8px rgba(0,0,0,0.22))"><path d="M2 2L2 21L7.3 15.8L11.2 23.8L14.3 22.3L10.4 14.3L17.8 14.3L2 2Z" fill="#0D0D0F" stroke="#FFFFFF" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
  var INTERACTIVE_HINTS = {
    "1.7": "Click tabs",
    "3.2": "Drag slider",
    "3.3": "Hover magnet",
    "3.4": "Hover dock",
    "3.6": "Tilt card",
    "5.1": "Move lens",
    "5.2": "Slide glass",
    "5.4": "Inspect pixels",
    "5.6": "Move attractor",
    "6.2": "Scrub chart",
    "6.6": "Scrub audio",
    "8.1": "Click switch",
    "8.3": "Press keys",
    "9.1": "Move orb",
    "9.4": "Click accept"
  };
  function attachStagePointer(el) {
    const ptr = {
      active: false,
      down: false,
      x: STAGE_W * 0.5,
      y: STAGE_H * 0.5,
      sx: STAGE_W * 0.5,
      sy: STAGE_H * 0.5,
      ux: 0.5,
      uy: 0.5,
      nx: 0,
      ny: 0,
      vx: 0,
      update(dt = 0.016) {
        const k = 1 - Math.exp(-16 * dt);
        const prevSx = this.sx;
        this.sx = lerp(this.sx, this.x, k);
        this.sy = lerp(this.sy, this.y, k);
        this.vx = (this.sx - prevSx) / Math.max(8e-3, dt);
        this.ux = clamp(this.sx / STAGE_W, 0, 1);
        this.uy = clamp(this.sy / STAGE_H, 0, 1);
        this.nx = this.ux * 2 - 1;
        this.ny = this.uy * 2 - 1;
      }
    };
    const toStage = (e) => {
      const r = el.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) return;
      ptr.x = clamp((e.clientX - r.left) / r.width * STAGE_W, 0, STAGE_W);
      ptr.y = clamp((e.clientY - r.top) / r.height * STAGE_H, 0, STAGE_H);
    };
    const onMove = (e) => {
      toStage(e);
      ptr.active = true;
    };
    const onDown = (e) => {
      toStage(e);
      ptr.active = true;
      ptr.down = true;
    };
    const onUp = () => {
      ptr.down = false;
    };
    const onLeave = () => {
      ptr.active = false;
      ptr.down = false;
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    el.addEventListener("pointerleave", onLeave);
    ptr.destroy = () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointerleave", onLeave);
    };
    return ptr;
  }

  // continuity-craft-original/src/demos/engine-1-2.js
  var DUR = 6;
  var DEMOS_1_2 = {
    // 1.1 Shared-Element Navigation (Klein Blue × Warm Cream × Vermilion Color-Blocking)
    "1.1"(el) {
      el.innerHTML = `
      <div style="width:560px;height:350px;background:var(--scene);display:flex;align-items:center;justify-content:center">
      <div style="position:relative;width:430px;height:270px;border-radius:var(--panel);background:var(--surface);box-shadow:var(--lift);overflow:hidden">
        <div class="d-list" style="position:absolute;inset:0;padding:18px;display:flex;flex-direction:column;gap:10px">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:2px">
            <span style="font-size:17px;font-weight:700;color:var(--ink);letter-spacing:-0.02em">折光手记</span>
            <span style="font-size:10px;font-family:var(--mono);padding:3px 8px;border-radius:99px;background:var(--accent);color:var(--on);font-weight:600">第 09 期</span>
          </div>
          <div style="height:60px;border-radius:14px;background:var(--field)"></div>
          <div style="height:60px;border-radius:14px;background:var(--field);padding:10px 12px;display:flex;align-items:center;gap:12px">
            <div style="width:40px;height:40px;border-radius:10px;background:linear-gradient(135deg,var(--mint),var(--sky) 58%,var(--deep))"></div>
            <div><div style="font-size:13px;font-weight:600;color:var(--ink)">动效节奏</div><div style="font-size:11px;color:var(--muted)">阅读 3 分钟</div></div>
          </div>
        </div>
        <div class="d-sheet" style="position:absolute;inset:0;background:var(--surface);opacity:0"></div>
        <div class="d-back" style="position:absolute;left:18px;top:15px;font-size:12px;font-weight:600;color:var(--accent);opacity:0">\u2039 折光手记</div>
        <div class="d-thumb" style="position:absolute;background:linear-gradient(135deg,var(--mint),var(--sky) 58%,var(--deep));z-index:5"></div>
        <div class="d-title" style="position:absolute;font-weight:700;color:var(--ink);white-space:nowrap;transform-origin:left top;z-index:6">从列表到详情</div>
        <div class="d-body" style="position:absolute;left:22px;right:22px;top:194px;font-size:12px;line-height:1.6;color:var(--muted);z-index:6">点击条目时，标题与封面沿原来的位置展开。返回时，它们会落回列表。</div>
      </div></div>`;
      const list = el.querySelector(".d-list"), sheet = el.querySelector(".d-sheet"), back = el.querySelector(".d-back");
      const thumb = el.querySelector(".d-thumb"), title = el.querySelector(".d-title"), body = el.querySelector(".d-body");
      return (T) => {
        const p = openHoldClose(T % DUR, 0.55, 0.85, 3.45, 0.85);
        list.style.opacity = clamp(1 - p * 2.2);
        sheet.style.opacity = clamp(p * 1.8);
        back.style.opacity = clamp((p - 0.35) / 0.45);
        thumb.style.left = lerp(30, 0, p) + "px";
        thumb.style.top = lerp(57, 42, p) + "px";
        thumb.style.width = lerp(40, 430, p) + "px";
        thumb.style.height = lerp(40, 108, p) + "px";
        thumb.style.borderRadius = lerp(10, 0, p) + "px";
        title.style.left = lerp(82, 22, p) + "px";
        title.style.top = lerp(68, 162, p) + "px";
        title.style.fontSize = "13px";
        title.style.transform = `scale(${lerp(1, 1.42, p)})`;
        const bp = clamp((p - 0.48) / 0.42);
        body.style.opacity = bp;
        body.style.transform = `translateY(${lerp(8, 0, bp)}px)`;
      };
    },
    // 1.2 Card Expand & Pull Dismiss
    "1.2"(el) {
      el.innerHTML = `
      <div style="position:relative;width:440px;height:270px;border-radius:20px;background:var(--surface);border:0;overflow:hidden">
        <div style="position:absolute;right:18px;top:18px;width:194px;height:234px;border-radius:16px;background:var(--surface);border:0;overflow:hidden">
          <div style="height:126px;background:linear-gradient(140deg,var(--deep),var(--sky) 54%,var(--mint))"></div>
          <div style="padding:14px"><div style="font-size:14px;font-weight:600;color:var(--ink)">项目列表</div><div style="font-size:11px;color:var(--muted);margin-top:4px">当前版本</div></div>
        </div>
        <div class="d-veil" style="position:absolute;inset:0;background:color-mix(in srgb,var(--deep) 12%,transparent);opacity:0;z-index:4"></div>
        <div class="d-card" style="position:absolute;background:var(--surface);border:0;overflow:hidden;z-index:8;transform-origin:center top">
          <div class="d-art" style="width:100%;background:linear-gradient(140deg,var(--deep),var(--sky) 54%,var(--mint))"></div>
          <div style="padding:14px 18px">
            <div class="d-t" style="font-size:14px;font-weight:600;color:var(--ink);transform-origin:left top;white-space:nowrap">项目详情</div>
            <div class="d-b" style="font-size:12px;color:var(--muted);margin-top:8px;line-height:1.5">向下拖动时卡片跟随手势缩小，松开后回到列表。</div>
          </div>
        </div>
      </div>`;
      const card = el.querySelector(".d-card"), art = el.querySelector(".d-art"), veil = el.querySelector(".d-veil");
      const ttl = el.querySelector(".d-t"), body = el.querySelector(".d-b");
      return (T) => {
        const t = T % DUR;
        const p = openHoldClose(t, 0.5, 0.85, 3.55, 0.85);
        let dy = 0, sc = 1;
        if (t >= 3.05 && t < 3.55) {
          const dp = easeApple((t - 3.05) / 0.5);
          dy = dp * 18;
          sc = lerp(1, 0.88, dp);
        } else if (t >= 3.55 && t < 4) {
          const rp = easeApple((t - 3.55) / 0.45);
          dy = lerp(18, 0, rp);
          sc = lerp(0.88, 1, rp);
        }
        card.style.left = lerp(18, 12, p) + "px";
        card.style.top = lerp(18, 12, p) + dy + "px";
        card.style.width = lerp(194, 416, p) + "px";
        card.style.height = lerp(234, 246, p) + "px";
        card.style.borderRadius = lerp(16, 18, p) + "px";
        card.style.transform = `scale(${sc})`;
        art.style.height = lerp(126, 122, p) + "px";
        veil.style.opacity = p * 0.85;
        ttl.style.transform = `scale(${lerp(1, 1.32, p)})`;
        body.style.opacity = clamp((p - 0.48) / 0.42);
      };
    },
    // 1.3 Mini Bar Depth Expand
    "1.3"(el) {
      el.innerHTML = `
      <div style="position:relative;width:410px;height:270px;border-radius:var(--panel);background:var(--surface);border:0;overflow:hidden">
        <div class="d-feed" style="position:absolute;inset:0;background:var(--surface);padding:16px;display:flex;flex-direction:column;gap:8px;transform-origin:center center">
          <div style="font-size:15px;font-weight:600;color:var(--ink)">正在播放</div>
          <div style="height:44px;border-radius:var(--radius);background:var(--field)"></div>
          <div style="height:44px;border-radius:var(--radius);background:var(--field)"></div>
          <div class="d-dim" style="position:absolute;inset:0;background:var(--surface);opacity:0"></div>
        </div>
        <div class="d-sheet" style="position:absolute;background:var(--surface);border:0;overflow:hidden;z-index:8">
          <div class="d-cov" style="position:absolute;background:linear-gradient(140deg,var(--deep),var(--sky) 54%,var(--mint));display:flex;align-items:center;justify-content:center;color:var(--ink);font-weight:700">\u266A</div>
          <div class="d-ttl" style="position:absolute;color:var(--ink);font-weight:600;white-space:nowrap">夜航 · 折光电台</div>
          <div class="d-ply" style="position:absolute;border-radius:999px;background:var(--surface);color:var(--ink);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800">\u25B6</div>
          <div class="d-prog" style="position:absolute;left:32px;right:32px;bottom:64px;height:4px;border-radius:99px;background:var(--field);overflow:hidden"><div style="width:45%;height:100%;background:var(--accent)"></div></div>
        </div>
      </div>`;
      const feed = el.querySelector(".d-feed"), dim = el.querySelector(".d-dim"), sheet = el.querySelector(".d-sheet");
      const cov = el.querySelector(".d-cov"), ttl = el.querySelector(".d-ttl"), ply = el.querySelector(".d-ply"), prog = el.querySelector(".d-prog");
      return (T) => {
        const p = openHoldClose((T + 0.5) % DUR, 0.5, 0.85, 3.45, 0.9);
        feed.style.transform = `scale(${lerp(1, 0.94, p)})`;
        dim.style.opacity = p * 0.34;
        sheet.style.left = lerp(12, 0, p) + "px";
        sheet.style.top = lerp(204, 0, p) + "px";
        sheet.style.width = lerp(386, 410, p) + "px";
        sheet.style.height = lerp(54, 270, p) + "px";
        sheet.style.borderRadius = lerp(16, 20, p) + "px";
        const cs = lerp(38, 102, p);
        cov.style.left = lerp(8, (410 - 102) / 2, p) + "px";
        cov.style.top = lerp(8, 28, p) + "px";
        cov.style.width = cov.style.height = cs + "px";
        cov.style.borderRadius = lerp(10, 20, p) + "px";
        cov.style.fontSize = lerp(15, 36, p) + "px";
        ttl.style.left = lerp(56, 134, p) + "px";
        ttl.style.top = lerp(18, 146, p) + "px";
        ttl.style.fontSize = lerp(13, 16, p) + "px";
        const ps = lerp(32, 42, p);
        ply.style.left = lerp(342, (410 - 42) / 2, p) + "px";
        ply.style.top = lerp(11, 212, p) + "px";
        ply.style.width = ply.style.height = ps + "px";
        prog.style.opacity = clamp((p - 0.5) / 0.35);
      };
    },
    // 1.4 Search Bar Dock & FLIP Filter (Deep Forest Emerald × Acid Lime Color-Blocking)
    "1.4"(el) {
      el.innerHTML = `
      <div style="width:560px;height:350px;background:var(--scene);display:flex;align-items:center;justify-content:center">
      <div style="position:relative;width:430px;height:270px;border-radius:var(--panel);background:var(--surface);box-shadow:var(--lift);padding:18px;overflow:hidden">
        <div class="d-hdr" style="font-size:18px;font-weight:700;color:var(--ink);letter-spacing:-0.02em">搜索设计资源</div>
        <div class="d-sbar" style="position:absolute;left:18px;right:18px;height:38px;border-radius:var(--radius);background:var(--field);border:0;padding:0 12px;display:flex;align-items:center;justify-content:space-between;font-size:13px">
          <span class="d-q" style="color:var(--ink);font-weight:500"></span>
          <span class="d-can" style="color:var(--accent);font-weight:600;font-size:12px">取消</span>
        </div>
        <div class="d-r0" style="position:absolute;left:18px;right:18px;height:44px;border-radius:var(--radius);background:var(--field);border:0;padding:0 14px;display:flex;align-items:center;font-size:13px;font-weight:500;color:var(--ink)">文字排版</div>
        <div class="d-r1" style="position:absolute;left:18px;right:18px;height:44px;border-radius:var(--radius);background:var(--soft);border:0;padding:0 14px;display:flex;align-items:center;justify-content:space-between;font-size:13px;font-weight:600;color:var(--ink)"><span>动效设计</span><span style="font-size:10px;font-family:var(--mono);color:var(--accent)">命中</span></div>
        <div class="d-r2" style="position:absolute;left:18px;right:18px;height:44px;border-radius:var(--radius);background:var(--field);border:0;padding:0 14px;display:flex;align-items:center;font-size:13px;font-weight:500;color:var(--ink)">玻璃材质</div>
      </div></div>`;
      const hdr = el.querySelector(".d-hdr"), sbar = el.querySelector(".d-sbar"), q = el.querySelector(".d-q"), can = el.querySelector(".d-can");
      const r0 = el.querySelector(".d-r0"), r1 = el.querySelector(".d-r1"), r2 = el.querySelector(".d-r2");
      return (T) => {
        const p = openHoldClose(T % DUR, 0.5, 0.75, 3.6, 0.8);
        const filt = openHoldClose(T % DUR, 1.35, 0.6, 3.3, 0.6);
        hdr.style.opacity = clamp(1 - p / 0.35);
        sbar.style.top = lerp(52, 18, p) + "px";
        can.style.opacity = clamp((p - 0.3) / 0.5);
        const word = "动效";
        q.textContent = p > 0.3 ? word.slice(0, Math.round(filt * word.length)) : "Search...";
        q.style.color = filt > 0.05 ? palette.ink : palette.muted;
        r0.style.top = lerp(104, 72, p) + "px";
        r0.style.opacity = clamp(1 - filt * 1.4);
        r1.style.top = lerp(lerp(156, 124, p), 72, filt) + "px";

        r2.style.top = lerp(208, 176, p) + "px";
        r2.style.opacity = clamp(1 - filt * 1.4);
      };
    },
    // 1.5 Zero-Redraw Chart Expand
    "1.5"(el) {
      el.innerHTML = `
      <div style="position:relative;width:460px;height:270px">
        <div class="d-box" style="position:absolute;background:var(--surface);border:0;box-shadow:var(--lift);overflow:hidden">
          <div class="d-lbl" style="position:absolute;color:var(--muted);font-size:12px;font-weight:500">渲染稳定性</div>
          <div class="d-num" style="position:absolute;color:var(--ink);font-weight:700;font-variant-numeric:tabular-nums;transform-origin:left top">98.4%</div>
          ${[0, 1, 2, 3, 4].map((i) => `<div class="d-b${i}" style="position:absolute;border-radius:7px 7px 3px 3px;background:${i === 4 ? palette.accent : palette.line}"></div>`).join("")}
          <div class="d-ax" style="position:absolute;left:24px;right:24px;bottom:14px;display:flex;justify-content:space-between;font-size:11px;color:var(--muted)"><span>周一</span><span>周二</span><span>周三</span><span>周四</span><span>周五</span></div>
        </div>
      </div>`;
      const box = el.querySelector(".d-box"), lbl = el.querySelector(".d-lbl"), num = el.querySelector(".d-num"), ax = el.querySelector(".d-ax");
      const bars = [0, 1, 2, 3, 4].map((i) => el.querySelector(`.d-b${i}`));
      const ratios = [0.46, 0.7, 0.56, 0.86, 0.98];
      return (T) => {
        const p = openHoldClose((T + 0.8) % DUR, 0.5, 0.85, 3.4, 0.85);
        box.style.left = lerp(110, 0, p) + "px";
        box.style.top = lerp(48, 0, p) + "px";
        box.style.width = lerp(240, 460, p) + "px";
        box.style.height = lerp(172, 270, p) + "px";
        box.style.borderRadius = lerp(18, 22, p) + "px";
        lbl.style.left = lerp(18, 24, p) + "px";
        lbl.style.top = lerp(16, 20, p) + "px";
        num.style.left = lerp(18, 24, p) + "px";
        num.style.top = lerp(34, 40, p) + "px";
        num.style.fontSize = "24px";
        num.style.transform = `scale(${lerp(1, 1.35, p)})`;
        bars.forEach((b, i) => {
          b.style.left = lerp(18 + i * 42, 28 + i * 84, p) + "px";
          b.style.width = lerp(32, 66, p) + "px";
          b.style.height = lerp(ratios[i] * 66, ratios[i] * 142, p) + "px";
          b.style.bottom = lerp(18, 36, p) + "px";
        });
        ax.style.opacity = clamp((p - 0.5) / 0.35);
      };
    },
    // 1.6 Corner Popover & 25ms Stagger
    "1.6"(el) {
      el.innerHTML = `
      <div style="position:relative;width:400px;height:270px">
        <div class="d-btn" style="position:absolute;right:24px;top:20px;padding:9px 16px;border-radius:999px;background:var(--surface);color:var(--ink);font-size:13px;font-weight:600">操作 ▾</div>
        <div class="d-pop" style="position:absolute;right:24px;top:66px;width:220px;padding:8px;border-radius:18px;background:var(--surface);border:0;box-shadow:var(--lift);transform-origin:top right">
          <div class="d-hi" style="position:absolute;left:8px;right:8px;height:38px;border-radius:11px;background:var(--field)"></div>
          ${["新建项目", "创建副本", "慢放 0.3 倍", "复制描述"].map((t, i) => `<div class="d-mi${i}" style="position:relative;z-index:2;height:38px;padding:0 12px;display:flex;align-items:center;font-size:13px;font-weight:500;color:var(--ink)">${t}</div>`).join("")}
        </div>
      </div>`;
      const pop = el.querySelector(".d-pop"), hi = el.querySelector(".d-hi"), btn = el.querySelector(".d-btn");
      const items = [0, 1, 2, 3].map((i) => el.querySelector(`.d-mi${i}`));
      return (T) => {
        const t = T % DUR;
        const p = openHoldClose(t, 0.5, 0.55, 4.1, 0.55);
        btn.style.transform = t > 0.38 && t < 0.58 ? "scale(0.95)" : "scale(1)";
        pop.style.opacity = clamp(p * 1.4);
        pop.style.transform = `scale(${lerp(0.84, 1, p)}) translateY(${lerp(-6, 0, p)}px)`;
        items.forEach((it, i) => {
          const sp = openHoldClose(t, 0.65 + i * 0.06, 0.32, 4.05, 0.3);
          it.style.opacity = sp;
          it.style.transform = `translateY(${lerp(-4, 0, sp)}px)`;
        });
        const hiIdx = t < 2 ? 0 : t < 3 ? 2 : 3;
        hi.style.top = 8 + hiIdx * 38 + "px";
        hi.style.opacity = clamp((p - 0.5) * 2);
      };
    },
    // 1.7 Elastic Shared Tab Capsule (Signal Vermilion × Obsidian Color-Blocking)
    "1.7"(el) {
      el.innerHTML = `
      <div style="width:560px;height:350px;background:var(--scene);display:flex;align-items:center;justify-content:center">
      <div style="width:450px;display:flex;flex-direction:column;gap:18px">
        <div class="d-tbar" style="position:relative;height:52px;padding:5px;border-radius:16px;background:var(--field);box-shadow:var(--lift);display:grid;grid-template-columns:repeat(4,1fr);align-items:center">
          <div class="d-cap" style="position:absolute;top:5px;height:42px;border-radius:11px;background:var(--accent);box-shadow:var(--lift);transform-origin:center center"></div>
          ${["概览", "动效", "时长", "检查"].map((w, i) => `<div class="d-t${i}" data-interactive="true" style="position:relative;z-index:2;text-align:center;font-size:13px;font-weight:600;cursor:pointer;padding:10px 0;user-select:none">${w}</div>`).join("")}
        </div>
        <div style="position:relative;height:120px;border-radius:20px;background:var(--surface);border:0;overflow:hidden;display:flex;align-items:center;padding:0 24px">
          <div class="d-sub" style="font-size:17px;font-weight:600;color:var(--ink);letter-spacing:-0.02em">切换时，选中底色随标签移动</div>
        </div>
      </div></div>`;
      const cap = el.querySelector(".d-cap"), sub = el.querySelector(".d-sub");
      const tabs = [0, 1, 2, 3].map((i) => el.querySelector(`.d-t${i}`));
      const labels = ["切换时，选中底色随标签移动", "移动时，前缘轻微拉伸", "桌面端放慢切换速度", "切换途中也可以重新选择"];
      const hops = [{ f: 0, t: 3, s: 0.4, d: 0.7 }, { f: 3, t: 1, s: 2, d: 0.65 }, { f: 1, t: 2, s: 3.5, d: 0.55 }, { f: 2, t: 0, s: 4.9, d: 0.7 }];
      let manual = null;
      tabs.forEach((tb, idx) => {
        tb.addEventListener("click", (e) => {
          e.stopPropagation();
          const now = performance.now();
          const prevIdx = manual ? manual.to : 0;
          manual = { from: prevIdx, to: idx, startMs: now, lastMs: now };
        });
      });
      return (T, mode = "after") => {
        const slotW = (450 - 10) / 4;
        let cf = 0, ct = 0, u = 1;
        const now = performance.now();
        if (manual && now - manual.lastMs < 4200) {
          cf = manual.from;
          ct = manual.to;
          u = clamp((now - manual.startMs) / 420);
        } else {
          manual = null;
          const t = T % DUR;
          for (const h of hops) {
            if (t >= h.s && t < h.s + h.d) {
              cf = h.f;
              ct = h.t;
              u = (t - h.s) / h.d;
              break;
            } else if (t >= h.s + h.d) {
              cf = ct = h.t;
              u = 1;
            }
          }
        }
        const x0 = 5 + cf * slotW, x1 = 5 + ct * slotW;
        if (mode === "before") {
          const snap = u > 0.5 ? x1 : x0;
          cap.style.left = snap + "px";
          cap.style.width = slotW + "px";
          cap.style.transform = "scaleY(1)";
        } else {
          const lead = easeApple(clamp(u * 1.32)), trail = easeApple(clamp((u - 0.14) / 0.86));
          let lE = x1, rE = x1 + slotW;
          if (cf !== ct) {
            lE = x1 >= x0 ? lerp(x0, x1, trail) : lerp(x0, x1, lead);
            rE = x1 >= x0 ? lerp(x0 + slotW, x1 + slotW, lead) : lerp(x0 + slotW, x1 + slotW, trail);
          }
          const cw = Math.max(slotW, rE - lE);
          const sy = cf === ct ? 1 : 1 - Math.min(0.15, (cw - slotW) / slotW * 0.12);
          cap.style.left = lE + "px";
          cap.style.width = cw + "px";
          cap.style.transform = `scaleY(${sy})`;
        }
        const act = u > 0.35 ? ct : cf;
        tabs.forEach((tb, i) => tb.style.color = i === act ? palette.on : palette.muted);
        sub.textContent = labels[act];
      };
    },
    // 1.8 Orthogonal FLIP Layout Reorder
    "1.8"(el) {
      el.innerHTML = `
      <div style="position:relative;width:420px;height:210px">
        ${["导航", "卡片展开", "迷你播放器", "分段选择"].map((name, i) => `
          <div class="d-f${i}" style="position:absolute;width:200px;height:94px;border-radius:16px;background:var(--surface);border:0;box-shadow:var(--lift);padding:16px;display:flex;flex-direction:column;justify-content:space-between">
            <span style="width:9px;height:9px;border-radius:99px;background:${["#0D0D0F", "#3B9EFF", "#10B981", "#8E8E98"][i]}"></span>
            <span style="font-size:14px;font-weight:600;color:var(--ink)">${name}</span>
          </div>`).join("")}
      </div>`;
      const cards = [0, 1, 2, 3].map((i) => el.querySelector(`.d-f${i}`));
      const g = [{ x: 0, y: 0 }, { x: 220, y: 0 }, { x: 0, y: 112 }, { x: 220, y: 112 }];
      const alt = [g[1], g[3], g[0], g[2]];
      return (T) => {
        const p = openHoldClose(T % DUR, 0.7, 0.9, 3.6, 0.9);
        cards.forEach((c, i) => {
          c.style.transform = `translate(${lerp(g[i].x, alt[i].x, p)}px, ${lerp(g[i].y, alt[i].y, p)}px)`;
        });
      };
    },
    // 2.1 Auto-Height Dynamic Island
    "2.1"(el) {
      el.innerHTML = `
      <div class="d-isl" style="position:relative;background:var(--surface);color:var(--ink);overflow:hidden;box-shadow:var(--lift)">
        <div class="d-s0" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:9px;font-size:14px;font-weight:500"><span style="width:8px;height:8px;border-radius:99px;background:var(--accent)"></span>就绪</div>
        <div class="d-s1" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:space-between;padding:0 22px">
          <div><div style="font-size:14px;font-weight:600">检测动效</div><div style="font-size:12px;color:var(--muted)">回弹过程</div></div>
          <div style="display:flex;gap:3px;align-items:center;height:18px">${[0, 1, 2, 3].map((i) => `<span class="d-w${i}" style="width:3px;border-radius:99px;background:var(--accent)"></span>`).join("")}</div>
        </div>
        <div class="d-s2" style="position:absolute;inset:0;padding:18px 22px;display:flex;flex-direction:column;justify-content:space-between">
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:14px;font-weight:600"><span><span style="color:var(--accent);margin-right:6px">\u2713</span>Verified</span><span style="font-size:12px;color:var(--muted)">60 fps</span></div>
          <div style="padding:10px 12px;border-radius:var(--radius);background:var(--field);display:flex;justify-content:space-between;font-size:12px"><span>布局稳定</span><span style="color:var(--accent)">0.00 CLS</span></div>
        </div>
      </div>`;
      const isl = el.querySelector(".d-isl"), st = [0, 1, 2].map((i) => el.querySelector(`.d-s${i}`)), wb = [0, 1, 2, 3].map((i) => el.querySelector(`.d-w${i}`));
      const dims = [{ w: 136, h: 46, r: 23 }, { w: 320, h: 76, r: 24 }, { w: 350, h: 122, r: 22 }];
      return (T) => {
        const t = T % DUR, seg = Math.floor(t / 2) % 3, lt = t - seg * 2, prev = (seg + 2) % 3;
        const u = clamp(lt / 0.56), e = easeSpring(u);
        isl.style.width = lerp(dims[prev].w, dims[seg].w, e) + "px";
        isl.style.height = lerp(dims[prev].h, dims[seg].h, e) + "px";
        isl.style.borderRadius = lerp(dims[prev].r, dims[seg].r, e) + "px";
        st.forEach((s, i) => {
          if (i === prev && u < 0.35) s.style.opacity = 1 - u / 0.35;
          else if (i === seg) s.style.opacity = easeApple(clamp((u - 0.34) / 0.62));
          else s.style.opacity = 0;
        });
        wb.forEach((b, i) => b.style.height = 5 + Math.abs(Math.sin(T * 6 + i * 1.1)) * 13 + "px");
      };
    },
    // 2.2 Morphing Action Button
    "2.2"(el) {
      el.innerHTML = `
      <div class="d-btn" style="position:relative;height:58px;border-radius:999px;background:var(--accent);color:var(--on);display:flex;align-items:center;justify-content:center;overflow:hidden;box-shadow:var(--lift)">
        <div class="d-i" style="position:absolute;font-size:15px;font-weight:600;white-space:nowrap">确认付款</div>
        <div class="d-l" style="position:absolute"><div class="d-r" style="width:22px;height:22px;border-radius:99px;border:2.5px solid var(--soft);border-top-color:var(--on)"></div></div>
        <div class="d-d" style="position:absolute;display:flex;align-items:center;gap:8px;font-size:15px;font-weight:600;white-space:nowrap"><span style="width:20px;height:20px;border-radius:99px;background:var(--accent);color:var(--on);display:inline-flex;align-items:center;justify-content:center;font-size:11px">\u2713</span>已付款</div>
      </div>`;
      const btn = el.querySelector(".d-btn"), iE = el.querySelector(".d-i"), lE = el.querySelector(".d-l"), dE = el.querySelector(".d-d"), rE = el.querySelector(".d-r");
      return (T) => {
        const t = (T + 0.4) % DUR;
        let w = 180, sc = 1, iA = 0, lA = 0, dA = 0;
        if (t < 0.7) {
          w = 180;
          iA = 1;
        } else if (t < 1) {
          sc = 1 - Math.sin((t - 0.7) / 0.3 * Math.PI) * 0.06;
          w = 180;
          iA = 1;
        } else if (t < 1.5) {
          const p = easeApple((t - 1) / 0.5);
          w = lerp(180, 58, p);
          iA = clamp(1 - p / 0.34);
          lA = clamp((p - 0.48) / 0.45);
        } else if (t < 2.8) {
          w = 58;
          lA = 1;
        } else if (t < 3.4) {
          const p = easeSpring((t - 2.8) / 0.6);
          w = lerp(58, 126, p);
          lA = clamp(1 - p / 0.32);
          dA = clamp((p - 0.44) / 0.46);
        } else if (t < 4.9) {
          w = 126;
          dA = 1;
        } else if (t < 5.6) {
          const p = easeApple((t - 4.9) / 0.7);
          w = lerp(126, 180, p);
          dA = clamp(1 - p / 0.32);
          iA = clamp((p - 0.48) / 0.45);
        } else {
          w = 180;
          iA = 1;
        }
        btn.style.width = w + "px";
        btn.style.transform = `scale(${sc})`;
        iE.style.opacity = iA;
        lE.style.opacity = lA;
        dE.style.opacity = dA;
        rE.style.transform = `rotate(${t * 480}deg)`;
      };
    },
    // 2.3 Stacked Toast Deck
    "2.3"(el) {
      el.innerHTML = `
      <div style="position:relative;width:360px;height:230px">
        ${[
        { c: "#8E8E98", t: "已导出视频", s: "render_60fps.mp4", tm: "2m" },
        { c: "#6EC4FF", t: "网站已更新", s: "预览环境可访问", tm: "18s" },
        { c: "#34D399", t: "已收款", s: "$2,840.00 到账", tm: "刚刚" }
      ].map((m, idx) => `
          <div class="d-t${2 - idx}" style="position:absolute;left:0;right:0;height:64px;border-radius:16px;background:var(--surface);border:0;box-shadow:var(--lift);padding:0 16px;display:flex;align-items:center;justify-content:space-between;transform-origin:center top">
            <div style="display:flex;align-items:center;gap:12px"><span style="width:8px;height:8px;border-radius:99px;background:${m.c}"></span><div><div style="font-size:13px;font-weight:600;color:var(--ink)">${m.t}</div><div style="font-size:11px;color:var(--muted)">${m.s}</div></div></div>
            <span style="font-size:11px;color:var(--muted)">${m.tm}</span>
          </div>`).join("")}
      </div>`;
      const cards = [0, 1, 2].map((i) => el.querySelector(`.d-t${i}`));
      const st = [{ y: 92, s: 1, a: 1 }, { y: 78, s: 0.93, a: 0.74 }, { y: 64, s: 0.86, a: 0.45 }];
      const ex = [{ y: 8, s: 1, a: 1 }, { y: 84, s: 1, a: 1 }, { y: 160, s: 1, a: 1 }];
      return (T) => {
        const open = openHoldClose((T + 0.6) % DUR, 0.85, 0.85, 3.8, 0.85);
        cards.forEach((c, i) => {
          c.style.transform = `translateY(${lerp(st[i].y, ex[i].y, open)}px) scale(${lerp(st[i].s, ex[i].s, open)})`;
          c.style.opacity = lerp(st[i].a, ex[i].a, open);
        });
      };
    },
    // 2.4 Tabular Odometer Counter (Braun Warm Stone × Obsidian × Botanical Emerald)
    "2.4"(el) {
      el.innerHTML = `
      <div style="width:560px;height:350px;background:var(--scene);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px">
        <div style="font-size:11.5px;font-family:var(--mono);font-weight:600;letter-spacing:0.06em;color:var(--muted)">本月收入 · 美元</div>
        <div style="display:inline-flex;align-items:center;font-size:62px;font-weight:600;letter-spacing:-0.035em;font-variant-numeric:tabular-nums;color:var(--ink);height:66px;line-height:66px">
          <span style="color:var(--muted);font-weight:500">$</span>
          <span style="height:66px;overflow:hidden"><span class="d-n0" style="display:flex;flex-direction:column"></span></span>
          <span style="color:var(--muted)">,</span>
          <span style="height:66px;overflow:hidden"><span class="d-n1" style="display:flex;flex-direction:column"></span></span>
          <span style="height:66px;overflow:hidden"><span class="d-n2" style="display:flex;flex-direction:column"></span></span>
          <span style="height:66px;overflow:hidden"><span class="d-n3" style="display:flex;flex-direction:column"></span></span>
          <span style="color:var(--muted)">.</span>
          <span style="height:66px;overflow:hidden"><span class="d-n4" style="display:flex;flex-direction:column"></span></span>
          <span style="height:66px;overflow:hidden"><span class="d-n5" style="display:flex;flex-direction:column"></span></span>
        </div>
        <div style="padding:6px 15px;border-radius:999px;background:var(--soft);font-size:13px;font-weight:600;color:var(--accent);box-shadow:var(--lift)"><span style="display:inline-block;width:7px;height:7px;border-radius:99px;background:var(--accent);margin-right:7px"></span>+$1,566.50</div>
      </div>`;
      const strips = [0, 1, 2, 3, 4, 5].map((i) => {
        const s = el.querySelector(`.d-n${i}`);
        s.innerHTML = "0123456789".split("").map((d) => `<span>${d}</span>`).join("");
        return s;
      });
      const a = [1, 2, 8, 0, 0, 0], b = [2, 8, 4, 6, 5, 0];
      return (T) => {
        const p = openHoldClose(T % DUR, 0.65, 0.95, 3.55, 0.95);
        strips.forEach((s, i) => {
          const st = clamp(p * 1.24 - i * 0.045);
          s.style.transform = `translateY(${-lerp(a[i], b[i], st) * 66}px)`;
        });
      };
    },
    // 2.5 Calm AI Streaming & Thinking
    "2.5"(el) {
      const words = "切换 页面 时， 元素 保持 连贯 的 移动， 让 视线 更容易 跟上。".split(" ");
      el.innerHTML = `
      <div style="width:430px;display:flex;flex-direction:column;gap:14px">
        <div class="d-th" style="border-radius:14px;background:var(--field);border:0;overflow:hidden">
          <div style="height:38px;padding:0 14px;display:flex;align-items:center;justify-content:space-between;font-size:12px;font-weight:500;color:var(--muted)">
            <span><span style="display:inline-block;width:6px;height:6px;border-radius:99px;background:var(--accent);margin-right:8px"></span><span class="d-tl">思考中…</span></span><span>\u2304</span>
          </div>
          <div class="d-tb" style="padding:0 14px 12px;font-size:11.5px;line-height:1.5;color:var(--muted)">测量位置，保留锚点，计算过渡路径。</div>
        </div>
        <div class="d-pr" style="position:relative;font-size:21px;font-weight:500;line-height:1.45;color:var(--ink);min-height:70px">
          ${words.map((w, i) => `<span class="d-w${i}" style="display:inline-block;margin-right:0.24em">${w}</span>`).join("")}
          <span class="d-dot" style="position:absolute;width:9px;height:9px;border-radius:99px;background:var(--surface)"></span>
        </div>
      </div>`;
      const th = el.querySelector(".d-th"), tl = el.querySelector(".d-tl"), tb = el.querySelector(".d-tb"), dot = el.querySelector(".d-dot");
      const ws = words.map((_, i) => el.querySelector(`.d-w${i}`));
      return (T) => {
        const t = T % DUR;
        let op = 1;
        if (t >= 1.3 && t < 1.9) op = 1 - easeApple((t - 1.3) / 0.6);
        else if (t >= 1.9 && t < 5.3) op = 0;
        else if (t >= 5.3) op = easeApple((t - 5.3) / 0.7);
        th.style.height = lerp(38, 86, op) + "px";
        tb.style.opacity = clamp((op - 0.35) / 0.55);
        tl.textContent = t < 1.6 || t > 5.4 ? "思考中…" : "已思考 1.2 秒";
        const rf = 1 - smoothstep(5.1, 5.55, t);
        let last = null;
        ws.forEach((w, i) => {
          const wp = easeApple(clamp((t - (1.75 + i * 0.16)) / 0.32));
          w.style.opacity = wp * rf;
          w.style.transform = `translateY(${lerp(5, 0, wp)}px)`;
          if (wp > 0.08) last = w;
        });
        dot.style.opacity = smoothstep(1.65, 1.9, t) * rf;
        dot.style.left = (last ? last.offsetLeft + last.offsetWidth + 5 : 0) + "px";
        dot.style.top = (last ? last.offsetTop + 12 : 12) + "px";
      };
    },
    // 2.6 Directional Step Sheet
    "2.6"(el) {
      el.innerHTML = `
      <div style="width:360px;border-radius:var(--panel);background:var(--surface);color:var(--ink);overflow:hidden;box-shadow:var(--lift)">
        <div style="height:46px;padding:0 20px;border-bottom:1px solid rgba(13,13,15,.06);display:flex;align-items:center;justify-content:space-between">
          <span class="d-sl" style="font-size:12px;font-weight:600;color:var(--muted)">第 1 步，共 3 步</span>
          <div style="display:flex;gap:5px">${[0, 1, 2].map((i) => `<span class="d-p${i}" style="height:5px;border-radius:99px"></span>`).join("")}</div>
        </div>
        <div class="d-vp" style="position:relative;overflow:hidden">
          <div class="d-s0" style="position:absolute;inset:0;padding:18px 20px"><div style="font-size:17px;font-weight:600">选择到账方式</div><div style="margin-top:10px;display:flex;flex-direction:column;gap:7px"><div style="padding:9px 12px;border-radius:10px;background:var(--surface);color:var(--ink);display:flex;justify-content:space-between;font-size:12px"><span>普通</span><span>免费</span></div><div style="padding:9px 12px;border-radius:10px;background:var(--field);display:flex;justify-content:space-between;font-size:12px"><span>即时</span><span>$1.50</span></div></div></div>
          <div class="d-s1" style="position:absolute;inset:0;padding:18px 20px"><div style="font-size:17px;font-weight:600">确认转账</div><div style="font-size:12px;color:var(--muted);margin-top:6px">向收款人转账 $2,840.00。</div></div>
          <div class="d-s2" style="position:absolute;inset:0;padding:18px 20px"><div style="font-size:17px;font-weight:600"><span style="color:var(--accent);margin-right:6px">\u2713</span>已完成</div><div style="font-size:12px;color:var(--muted);margin-top:6px">转账已提交，请留意通知。</div></div>
        </div>
      </div>`;
      const vp = el.querySelector(".d-vp"), sl = el.querySelector(".d-sl");
      const ds = [0, 1, 2].map((i) => el.querySelector(`.d-p${i}`)), ss = [0, 1, 2].map((i) => el.querySelector(`.d-s${i}`));
      const hs = [148, 94, 114];
      return (T) => {
        const t = (T + 0.6) % DUR, seg = Math.floor(t / 2) % 3, lt = t - seg * 2, prev = (seg + 2) % 3;
        const u = clamp(lt / 0.6), e = easeApple(u);
        vp.style.height = lerp(hs[prev], hs[seg], e) + "px";
        sl.textContent = `第 ${seg + 1} 步，共 3 步`;
        ds.forEach((d, i) => {
          d.style.width = i === seg ? "18px" : "5px";
          d.style.background = i === seg ? palette.accent : palette.line;
        });
        ss.forEach((s, i) => {
          if (i === prev && u < 0.34) {
            s.style.opacity = 1 - u / 0.34;
            s.style.transform = `translateX(${-u * 60}px)`;
          } else if (i === seg) {
            const ip = easeApple(clamp((u - 0.44) / 0.56));
            s.style.opacity = ip;
            s.style.transform = `translateX(${(1 - ip) * 26}px)`;
          } else s.style.opacity = 0;
        });
      };
    }
  };

  // continuity-craft-original/src/demos/engine-3-4.js
  var DUR2 = 6;
  var DEMOS_3_4 = {
    // 3.1 Viscoelastic Island Split
    "3.1"(el) {
      const uid = "goo-" + Math.random().toString(36).slice(2, 7);
      el.innerHTML = `
      <svg style="position:absolute;width:0;height:0"><defs><filter id="${uid}"><feGaussianBlur in="SourceGraphic" stdDeviation="9" result="b"/><feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -10" result="g"/><feComposite in="SourceGraphic" in2="g" operator="atop"/></filter></defs></svg>
      <div style="position:relative;width:420px;height:160px">
        <div style="position:absolute;inset:0;filter:url(#${uid})">
          <div class="d-mb" style="position:absolute;top:52px;height:54px;border-radius:99px;background:var(--surface)"></div>
          <div class="d-ob" style="position:absolute;top:52px;width:54px;height:54px;border-radius:99px;background:var(--surface)"></div>
        </div>
        <div class="d-mf" style="position:absolute;top:52px;height:54px;display:flex;align-items:center;justify-content:space-between;padding:0 18px;color:var(--ink)">
          <span style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600"><span style="width:8px;height:8px;border-radius:99px;background:var(--accent)"></span>语音开启</span>
          <span style="font-size:12px;color:var(--muted);font-variant-numeric:tabular-nums">01:24</span>
        </div>
        <div class="d-of" style="position:absolute;top:52px;width:54px;height:54px;display:flex;align-items:center;justify-content:center">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round"><path d="M12 4v16M7 8v8M17 8v8"/></svg>
        </div>
      </div>`;
      const mb = el.querySelector(".d-mb"), mf = el.querySelector(".d-mf"), ob = el.querySelector(".d-ob"), of = el.querySelector(".d-of");
      return (T) => {
        const t = T % DUR2;
        let sep = 0;
        if (t >= 0.7 && t < 1.85) sep = easeSpring((t - 0.7) / 1.15);
        else if (t >= 1.85 && t < 3.65) sep = 1;
        else if (t >= 3.65 && t < 4.75) sep = 1 - easeApple((t - 3.65) / 1.1);
        const mw = lerp(206, 188, sep), mx = lerp(107, 74, sep), ox = lerp(mx + mw - 54, mx + mw + 20, sep);
        mb.style.left = mf.style.left = mx + "px";
        mb.style.width = mf.style.width = mw + "px";
        ob.style.left = of.style.left = ox + "px";
        const ia = clamp((sep - 0.35) / 0.5);
        of.style.opacity = ia;
        of.style.transform = `scale(${lerp(0.65, 1, ia)})`;
      };
    },
    // 3.2 Elastic Velocity Slider (Interactive drag)
    "3.2"(el) {
      el.innerHTML = `
      <div style="position:relative;width:360px;height:140px;display:flex;flex-direction:column;align-items:center;justify-content:center">
        <div class="d-bub" style="position:absolute;top:8px;padding:6px 13px;border-radius:99px;background:var(--surface);color:var(--ink);font-size:14px;font-weight:600;font-variant-numeric:tabular-nums;transform-origin:center bottom;pointer-events:none">50%</div>
        <div class="d-trk" data-interactive="true" style="position:relative;width:320px;height:36px;margin-top:34px;border-radius:99px;background:var(--field);border:0;overflow:hidden;cursor:ew-resize">
          <div class="d-fl" style="position:absolute;left:0;top:0;bottom:0;background:var(--accent);border-radius:99px;pointer-events:none"></div>
        </div>
      </div>`;
      const bub = el.querySelector(".d-bub"), trk = el.querySelector(".d-trk"), fl = el.querySelector(".d-fl");
      const ptr = attachStagePointer(el);
      trk.addEventListener("click", (e) => e.stopPropagation());
      let dragVal = 0.5, lastDragVal = 0.5;
      const evalRaw = (time) => {
        const u = (time % DUR2 + DUR2) % DUR2;
        if (u < 1.55) return lerp(0.35, 1.14, easeApple(u / 1.55));
        if (u < 2.25) return lerp(1.14, 1, easeSpring((u - 1.55) / 0.7));
        if (u < 2.85) return 1;
        if (u < 4.35) return lerp(1, -0.1, easeApple((u - 2.85) / 1.5));
        if (u < 5.05) return lerp(-0.1, 0, easeSpring((u - 4.35) / 0.7));
        return lerp(0, 0.35, easeApple((u - 5.05) / 0.95));
      };
      return {
        tick(T, mode = "after") {
          ptr.update();
          let raw, vel;
          if (ptr.active) {
            const target = (ptr.sx - 120) / 320;
            lastDragVal = dragVal;
            dragVal = lerp(dragVal, clamp(target, -0.14, 1.14), 0.35);
            raw = dragVal;
            vel = (dragVal - lastDragVal) / 0.016;
          } else {
            raw = evalRaw(T);
            vel = (raw - evalRaw(T - 0.03)) / 0.03;
            dragVal = raw;
          }
          const pct = clamp(raw);
          if (mode === "before") {
            trk.style.transform = "none";
            fl.style.width = Math.max(0.11, pct) * 100 + "%";
            bub.style.left = 20 + pct * 320 + "px";
            bub.style.transform = "translateX(-50%)";
            bub.textContent = Math.round(pct * 100) + "%";
            return;
          }
          const oR = Math.max(0, raw - 1), oL = Math.max(0, -raw), ov = oR + oL, sh = (oR - oL) * 110;
          trk.style.transform = `translateX(${sh}px) scaleX(${1 + ov * 0.6}) scaleY(${1 - ov * 0.4})`;
          fl.style.width = Math.max(0.11, pct) * 100 + "%";
          bub.style.left = 20 + pct * 320 + sh + "px";
          bub.style.transform = `translateX(-50%) rotate(${clamp(vel * 11, -16, 16)}deg)`;
          bub.textContent = Math.round(pct * 100) + "%";
        },
        destroy() {
          ptr.destroy();
        }
      };
    },
    // 3.3 Magnetic Pull Button (Deep Cobalt × Acid Lime Color-Blocking)
    "3.3"(el) {
      el.innerHTML = `
      <div style="position:relative;width:560px;height:350px;background:var(--scene);display:flex;align-items:center;justify-content:center">
      <div class="d-rng" style="position:absolute;width:244px;height:244px;border-radius:999px;border:1.5px dashed rgba(212,255,62,.24)"></div>
      <div class="d-btn" style="width:172px;height:58px;border-radius:999px;background:var(--accent);color:var(--on);display:flex;align-items:center;justify-content:center;box-shadow:var(--lift)">
        <span class="d-in" style="font-size:15px;font-weight:700;letter-spacing:-0.01em">探索 →</span>
      </div>
      ${MAC_CURSOR_WHITE}</div>`;
      const btn = el.querySelector(".d-btn"), inn = el.querySelector(".d-in"), rng = el.querySelector(".d-rng"), cur = el.querySelector("svg");
      const ptr = attachStagePointer(el);
      return {
        tick(T) {
          ptr.update();
          const a = T / DUR2 * Math.PI * 2;
          const cx = ptr.active ? ptr.sx : 280 + Math.cos(a) * 155;
          const cy = ptr.active ? ptr.sy : 175 + Math.sin(a * 2) * 76;
          cur.style.opacity = ptr.active ? 0 : 1;
          cur.style.left = cx + "px";
          cur.style.top = cy + "px";
          const dx = cx - 280, dy = cy - 175, g = Math.exp(-Math.pow(Math.hypot(dx, dy) / 120, 2));
          btn.style.transform = `translate(${dx * 0.34 * g}px,${dy * 0.34 * g}px) scale(${1 + 0.04 * g})`;
          inn.style.transform = `translate(${dx * 0.16 * g}px,${dy * 0.16 * g}px)`;
          rng.style.borderColor = `rgba(255,255,255,${0.08 + 0.14 * g})`;
        },
        destroy() {
          ptr.destroy();
        }
      };
    },
    // 3.4 Gaussian Magnification Dock (Sunlit Tahoe Peach-Sky × Jewel-Tone App Icons)
    "3.4"(el) {
      const icons = [
        { svg: '<circle cx="12" cy="12" r="7"/>', bg: "linear-gradient(145deg,#2563EB,#1D4ED8)" },
        { svg: '<rect x="5" y="5" width="14" height="14" rx="3.5"/>', bg: "linear-gradient(145deg,#FF5A36,#DC2626)" },
        { svg: '<path d="M12 4l8 15H4L12 4z" stroke-linejoin="round"/>', bg: "linear-gradient(145deg,#10B981,#047857)" },
        { svg: '<path d="M5 12h14M12 5v14" stroke-linecap="round"/>', bg: "linear-gradient(145deg,#8B5CF6,#6D28D9)" },
        { svg: '<path d="M4 15c3-6 5-6 8 0s5 6 8 0" stroke-linecap="round"/>', bg: "linear-gradient(145deg,#F59E0B,#D97706)" },
        { svg: '<circle cx="12" cy="12" r="3" fill="currentColor"/><circle cx="12" cy="12" r="8"/>', bg: "linear-gradient(145deg,#18181B,#09090B)" }
      ];
      el.innerHTML = `
      <div style="position:relative;width:560px;height:350px;background:var(--scene);display:flex;align-items:center;justify-content:center">
      <div style="height:72px;padding:0 16px 11px;border-radius:24px;background:var(--surface);backdrop-filter:blur(16px);box-shadow:var(--lift);display:flex;align-items:flex-end;gap:10px;margin-top:34px">
        ${icons.map((ic, i) => `<div class="d-i${i}" style="width:46px;height:46px;border-radius:13px;background:${ic.bg};box-shadow:var(--lift);display:flex;align-items:center;justify-content:center;color:white;flex-shrink:0"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">${ic.svg}</svg></div>`).join("")}
      </div>${MAC_CURSOR_DARK}</div>`;
      const items = icons.map((_, i) => el.querySelector(`.d-i${i}`)), cur = el.querySelector(":scope > div > svg");
      const ptr = attachStagePointer(el);
      return {
        tick(T) {
          ptr.update();
          const a = T / DUR2 * Math.PI * 2;
          const sx = ptr.active ? ptr.sx : 280 + Math.sin(a) * 168;
          cur.style.opacity = ptr.active ? 0 : 1;
          cur.style.left = sx + "px";
          cur.style.top = 198 + Math.cos(a * 2) * 6 + "px";
          items.forEach((it, i) => {
            const bx = 280 + (i - 2.5) * 56, g = Math.exp(-Math.pow(Math.abs(sx - bx) / 72, 2));
            const sz = lerp(46, 74, g);
            it.style.width = it.style.height = sz + "px";
            it.style.borderRadius = lerp(13, 20, g) + "px";
            it.style.transform = `translateY(${-g * 14}px)`;
          });
        },
        destroy() {
          ptr.destroy();
        }
      };
    },
    // 3.5 Swipe-to-Action Tension Snap
    "3.5"(el) {
      el.innerHTML = `
      <div style="position:relative;width:390px;height:210px">
        <div class="d-w0" style="position:absolute;left:0;right:0;top:0;height:62px;border-radius:15px;overflow:hidden">
          <div class="d-u" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:flex-end;padding-right:18px;background:var(--muted)">
            <span class="d-p" style="color:var(--ink);font-size:12px;font-weight:600">✓ 归档</span>
          </div>
          <div class="d-f0" style="position:absolute;inset:0;border-radius:15px;background:var(--surface);border:0;padding:0 16px;display:flex;align-items:center;justify-content:space-between"><span style="font-size:13px;font-weight:600;color:var(--ink)">设计评审</span><span style="font-size:11px;color:var(--muted)">2m</span></div>
        </div>
        <div class="d-w1" style="position:absolute;left:0;right:0;top:72px;height:62px;border-radius:15px;background:var(--surface);border:0;padding:0 16px;display:flex;align-items:center;justify-content:space-between"><span style="font-size:13px;font-weight:600;color:var(--ink)">版本发布</span><span style="font-size:11px;color:var(--muted)">14m</span></div>
        <div class="d-w2" style="position:absolute;left:0;right:0;top:144px;height:62px;border-radius:15px;background:var(--surface);border:0;padding:0 16px;display:flex;align-items:center;justify-content:space-between"><span style="font-size:13px;font-weight:600;color:var(--ink)">动效参数</span><span style="font-size:11px;color:var(--muted)">1h</span></div>
      </div>`;
      const w0 = el.querySelector(".d-w0"), f0 = el.querySelector(".d-f0"), uE = el.querySelector(".d-u"), pE = el.querySelector(".d-p");
      const w1 = el.querySelector(".d-w1"), w2 = el.querySelector(".d-w2");
      return (T) => {
        const t = (T + 0.5) % DUR2;
        let sx = 0, snap = 0, col = 0, a0 = 1;
        if (t >= 0.75 && t < 1.9) {
          const u = (t - 0.75) / 1.15;
          sx = -lerp(0, 125, easeApple(u));
          if (u > 0.56) snap = easeSpring(clamp((u - 0.56) / 0.25));
        } else if (t >= 1.9 && t < 2.65) {
          const u = (t - 1.9) / 0.75;
          sx = -lerp(125, 400, easeApple(u));
          snap = 1;
          col = easeApple(clamp((u - 0.25) / 0.75));
          a0 = 1 - smoothstep(0.15, 0.75, u);
        } else if (t >= 2.65 && t < 4.55) {
          sx = -400;
          snap = 1;
          col = 1;
          a0 = 0;
        } else if (t >= 4.55 && t < 5.45) {
          const u = easeApple((t - 4.55) / 0.9);
          col = 1 - u;
          a0 = smoothstep(0.2, 0.85, u);
        }
        f0.style.transform = `translateX(${sx}px)`;
        w0.style.height = lerp(62, 0, col) + "px";
        w0.style.opacity = a0;
        uE.style.background = snap > 0.15 ? "#10B981" : "#8E8E98";
        pE.style.transform = `scale(${0.88 + snap * 0.18})`;
        pE.style.opacity = clamp(-sx / 55);
        w1.style.transform = w2.style.transform = `translateY(${-col * 72}px)`;
      };
    },
    // 3.6 Specular 3D Tilt Metal Card (Interactive tilt)
    "3.6"(el) {
      el.innerHTML = `
      <div style="perspective:820px">
        <div class="d-c" style="position:relative;width:320px;height:198px;border-radius:20px;background:linear-gradient(135deg,#1E2028,#111217 48%,#0B0C10);border:1px solid rgba(255,255,255,.14);box-shadow:inset 0 1px 0 rgba(255,255,255,.24),0 28px 56px -14px rgba(0,0,0,.9);padding:22px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden">
          <div class="d-sh" style="position:absolute;inset:-60%;background:radial-gradient(circle,rgba(255,255,255,.22) 0%,rgba(110,196,255,.08) 28%,transparent 58%)"></div>
          <div class="d-st" style="position:absolute;inset:-40%;background:linear-gradient(115deg,transparent 36%,rgba(255,255,255,.14) 49%,transparent 65%)"></div>
          <div style="position:relative;display:flex;justify-content:space-between"><div style="width:34px;height:24px;border-radius:6px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.18)"></div><span style="font-size:11px;letter-spacing:.12em;color:rgba(255,255,255,.5)">TITANIUM</span></div>
          <div style="position:relative;display:flex;justify-content:space-between;align-items:flex-end"><div><div style="font-size:18px;font-weight:600;color:#FAFAF8">Foldlight 03</div><div style="font-size:11px;color:rgba(255,255,255,.45);margin-top:2px">\u2022\u2022\u2022\u2022 2026</div></div><span style="width:8px;height:8px;border-radius:99px;background:#6EC4FF"></span></div>
        </div>
      </div>`;
      const card = el.querySelector(".d-c"), sh = el.querySelector(".d-sh"), st = el.querySelector(".d-st");
      const ptr = attachStagePointer(el);
      return {
        tick(T, mode = "after") {
          ptr.update();
          const a = T / DUR2 * Math.PI * 2;
          const nx = ptr.active ? ptr.nx : Math.cos(a);
          const ny = ptr.active ? ptr.ny : Math.sin(a * 2);
          if (mode === "before") {
            card.style.transform = "none";
            sh.style.opacity = 0;
            st.style.opacity = 0;
            return;
          }
          sh.style.opacity = 1;
          st.style.opacity = 1;
          card.style.transform = `rotateX(${-ny * 11.5}deg) rotateY(${nx * 14.5}deg)`;
          sh.style.transform = `translate(${nx * 85}px,${ny * 60}px)`;
          st.style.transform = `translateX(${nx * 110}px)`;
        },
        destroy() {
          ptr.destroy();
        }
      };
    },
    // 4.1 Vernier Optical Ruler
    "4.1"(el) {
      el.innerHTML = `
      <div style="width:440px;display:flex;flex-direction:column;align-items:center;gap:20px">
        <div style="font-variant-numeric:tabular-nums"><span class="d-v" style="font-size:48px;font-weight:600;letter-spacing:-.03em">50</span><span style="font-size:18px;color:var(--muted);margin-left:4px">mm</span></div>
        <div class="d-r" style="position:relative;width:440px;height:72px;overflow:hidden;-webkit-mask-image:linear-gradient(to right,transparent,black 18%,black 82%,transparent);mask-image:linear-gradient(to right,transparent,black 18%,black 82%,transparent)">
          <div style="position:absolute;left:50%;top:2px;bottom:14px;width:2px;margin-left:-1px;background:var(--accent);z-index:5"></div>
        </div>
      </div>`;
      const rEl = el.querySelector(".d-r"), vEl = el.querySelector(".d-v"), ticks = [];
      for (let mm = 10; mm <= 100; mm++) {
        const tk = document.createElement("div");
        tk.style.cssText = "position:absolute;bottom:14px;width:1.8px;background:var(--ink);border-radius:99px";
        rEl.appendChild(tk);
        ticks.push({ mm, maj: mm % 5 === 0, tk });
      }
      return (T) => {
        const t = T % DUR2;
        let mm = 24;
        if (t < 1.8) mm = lerp(24, 50, easeApple(t / 1.8));
        else if (t < 2.2) mm = 50;
        else if (t < 4) mm = lerp(50, 85, easeApple((t - 2.2) / 1.8));
        else if (t < 4.4) mm = 85;
        else mm = lerp(85, 24, easeApple((t - 4.4) / 1.6));
        vEl.textContent = String(Math.round(mm));
        for (const it of ticks) {
          const dx = (it.mm - mm) * 9.5, g = Math.exp(-Math.pow(dx / 46, 2));
          it.tk.style.left = 220 + dx + "px";
          it.tk.style.height = (it.maj ? 26 : 14) + g * (it.maj ? 16 : 10) + "px";
          it.tk.style.opacity = it.maj ? 0.35 + g * 0.65 : 0.16 + g * 0.48;
        }
      };
    },
    // 4.2 Split-Flap Mechanical Display
    "4.2"(el) {
      el.innerHTML = `<div style="display:flex;gap:10px">${[0, 1, 2, 3].map((i) => `
      <div class="d-fl${i}" style="position:relative;width:82px;height:110px;border-radius:12px;background:#14151B;perspective:500px;box-shadow:0 16px 36px -10px rgba(0,0,0,.85)">
        <div class="st" style="position:absolute;inset:0 0 55px 0;overflow:hidden;border-radius:12px 12px 0 0;background:#1D1F27;border:1px solid rgba(255,255,255,.09);border-bottom:none;display:flex;justify-content:center;font-size:62px;font-weight:600;color:#FAFAF8"><span style="line-height:110px">C</span></div>
        <div class="sb" style="position:absolute;inset:55px 0 0 0;overflow:hidden;border-radius:0 0 12px 12px;background:#14161D;border:1px solid rgba(255,255,255,.07);border-top:none;display:flex;justify-content:center;align-items:flex-end;font-size:62px;font-weight:600;color:#FAFAF8"><span style="line-height:110px">C</span></div>
        <div class="ft" style="position:absolute;inset:0 0 55px 0;overflow:hidden;border-radius:12px 12px 0 0;background:#1D1F27;border:1px solid rgba(255,255,255,.09);border-bottom:none;display:flex;justify-content:center;font-size:62px;font-weight:600;color:#FAFAF8;transform-origin:center bottom;backface-visibility:hidden;z-index:4"><span style="line-height:110px">C</span></div>
        <div class="fb" style="position:absolute;inset:55px 0 0 0;overflow:hidden;border-radius:0 0 12px 12px;background:#14161D;border:1px solid rgba(255,255,255,.07);border-top:none;display:flex;justify-content:center;align-items:flex-end;font-size:62px;font-weight:600;color:#FAFAF8;transform-origin:center top;backface-visibility:hidden;z-index:5"><span style="line-height:110px">C</span></div>
        <div style="position:absolute;left:0;right:0;top:54px;height:2px;background:#060608;z-index:8"></div>
      </div>`).join("")}</div>`;
      const cells = [0, 1, 2, 3].map((i) => {
        const c = el.querySelector(`.d-fl${i}`);
        return { st: c.querySelector(".st span"), sb: c.querySelector(".sb span"), ftW: c.querySelector(".ft"), ft: c.querySelector(".ft span"), fbW: c.querySelector(".fb"), fb: c.querySelector(".fb span") };
      });
      const words = ["CALM", "PURE", "LIVE"];
      return (T) => {
        const t = (T + 0.3) % DUR2, seg = Math.floor(t / 2) % 3, lt = t - seg * 2;
        const wA = words[seg], wB = words[(seg + 1) % 3];
        cells.forEach((c, i) => {
          const u = clamp((lt - (0.9 + i * 0.085)) / 0.44);
          if (u <= 0) {
            c.st.textContent = c.sb.textContent = wA[i];
            c.ftW.style.opacity = c.fbW.style.opacity = 0;
          } else if (u >= 1) {
            c.st.textContent = c.sb.textContent = wB[i];
            c.ftW.style.opacity = c.fbW.style.opacity = 0;
          } else if (u < 0.5) {
            c.st.textContent = wB[i];
            c.sb.textContent = c.ft.textContent = wA[i];
            c.ftW.style.opacity = 1;
            c.ftW.style.transform = `rotateX(${-easeApple(u * 2) * 90}deg)`;
            c.fbW.style.opacity = 0;
          } else {
            c.st.textContent = c.fb.textContent = wB[i];
            c.sb.textContent = wA[i];
            c.ftW.style.opacity = 0;
            c.fbW.style.opacity = 1;
            c.fbW.style.transform = `rotateX(${(1 - easeApple((u - 0.5) * 2)) * 90}deg)`;
          }
        });
      };
    },
    // 4.3 3D Card Deck Shuffle
    "4.3"(el) {
      el.innerHTML = `
      <div style="position:relative;width:360px;height:220px">
        ${[
        { bg: "#FAFAF8", fg: "#0D0D0F", tag: "01 / FORM", t: "层次与空间", dot: "#0D0D0F" },
        { bg: "#ECECE8", fg: "#0D0D0F", tag: "02 / MOTION", t: "弹簧与惯性", dot: "#3B9EFF" },
        { bg: "#181920", fg: "#FAFAF8", tag: "03 / CRAFT", t: "触感与重量", dot: "#34D399" }
      ].map((c, i) => `
          <div class="d-c${i}" style="position:absolute;left:50px;top:32px;width:260px;height:166px;border-radius:20px;background:${c.bg};color:${c.fg};padding:20px;display:flex;flex-direction:column;justify-content:space-between;box-shadow:var(--lift);border:0">
            <div style="display:flex;justify-content:space-between;align-items:center"><span style="font-size:11px;font-weight:600;opacity:.55">${c.tag}</span><span style="width:8px;height:8px;border-radius:99px;background:${c.dot}"></span></div>
            <div style="font-size:20px;font-weight:600;letter-spacing:-.02em">${c.t}</div>
          </div>`).join("")}
      </div>`;
      const cards = [0, 1, 2].map((i) => el.querySelector(`.d-c${i}`));
      const slots = [{ y: 0, s: 1, r: 0, op: 1 }, { y: -14, s: 0.93, r: -2.2, op: 0.88 }, { y: -26, s: 0.86, r: 2.6, op: 0.62 }];
      return (T) => {
        const t = T % DUR2, cyc = Math.floor(t / 2) % 3, lt = t - cyc * 2, mU = clamp((lt - 0.55) / 1.1);
        cards.forEach((c, id) => {
          const rk = (id - cyc + 3) % 3;
          if (rk === 0) {
            if (mU < 0.5) {
              const p = easeApple(mU * 2);
              c.style.zIndex = 30;
              c.style.opacity = 1;
              c.style.transform = `translate(${p * 165}px,${-p * 12}px) rotate(${p * 10}deg) scale(${lerp(1, 0.96, p)})`;
            } else {
              const p = easeApple((mU - 0.5) * 2);
              c.style.zIndex = 5;
              c.style.opacity = lerp(1, 0.62, p);
              c.style.transform = `translate(${lerp(165, 0, p)}px,${lerp(-12, -26, p)}px) rotate(${lerp(10, 2.6, p)}deg) scale(${lerp(0.96, 0.86, p)})`;
            }
          } else {
            const p = easeApple(clamp((mU - 0.12) / 0.88)), f = slots[rk], to = slots[rk - 1];
            c.style.zIndex = rk === 1 ? 22 : 14;
            c.style.opacity = lerp(f.op, to.op, p);
            c.style.transform = `translate(0,${lerp(f.y, to.y, p)}px) rotate(${lerp(f.r, to.r, p)}deg) scale(${lerp(f.s, to.s, p)})`;
          }
        });
      };
    },
    // 4.4 Floating Selection Toolbar
    "4.4"(el) {
      el.innerHTML = `
      <div style="position:relative;width:460px;height:180px;display:flex;align-items:center;justify-content:center">
        <div class="d-bar" style="position:absolute;top:16px;left:220px;height:40px;padding:0 8px;border-radius:99px;background:var(--surface);color:var(--ink);display:flex;align-items:center;gap:10px;font-size:12px;font-weight:600;box-shadow:var(--lift);transform-origin:center bottom">
          <span style="padding-left:6px">B</span><span style="font-style:italic">I</span><span>链接</span><span style="color:var(--accent);padding-right:6px">\u25CF 提问</span>
        </div>
        <div style="font-size:24px;font-weight:500;line-height:1.48;color:var(--ink);text-align:center">
          好的设计经得起<span style="position:relative;display:inline-block;padding:0 4px"><span class="d-hl" style="position:absolute;left:0;top:3px;bottom:2px;border-radius:6px;background:var(--soft)"></span><span style="position:relative">细节推敲</span></span><br/>。
        </div>
      </div>`;
      const hl = el.querySelector(".d-hl"), bar = el.querySelector(".d-bar");
      return (T) => {
        const t = (T + 0.4) % DUR2;
        let sp = 0, bp = 0;
        if (t >= 0.5 && t < 1.5) sp = easeApple((t - 0.5) / 1);
        else if (t >= 1.5 && t < 4.4) {
          sp = 1;
          bp = easeSpring(clamp((t - 1.5) / 0.45));
        } else if (t >= 4.4 && t < 5.2) {
          const d = easeApple((t - 4.4) / 0.8);
          bp = 1 - d;
          sp = 1 - smoothstep(4.6, 5.15, t);
        }
        hl.style.width = sp * 100 + "%";
        bar.style.opacity = clamp(bp);
        bar.style.transform = `translateY(${lerp(8, 0, bp)}px) scale(${lerp(0.88, 1, bp)})`;
      };
    },
    // 4.5 Precision Rotary Dial
    "4.5"(el) {
      const svgNS = "http://www.w3.org/2000/svg";
      el.innerHTML = `
      <div style="position:relative;width:236px;height:236px;display:flex;align-items:center;justify-content:center">
        <svg class="d-svg" width="236" height="236" viewBox="0 0 236 236" style="position:absolute;inset:0"></svg>
        <div style="position:relative;width:142px;height:142px;border-radius:999px;background:var(--surface);border:0;box-shadow:var(--lift);display:flex;flex-direction:column;align-items:center;justify-content:center">
          <div class="d-r" style="position:absolute;inset:0"><div style="position:absolute;top:11px;left:50%;width:6px;height:6px;margin-left:-3px;border-radius:99px;background:var(--accent)"></div></div>
          <div class="d-dg" style="font-size:34px;font-weight:600;letter-spacing:-.03em;font-variant-numeric:tabular-nums">22.0\xB0</div>
          <div style="font-size:10px;font-weight:600;color:var(--muted);letter-spacing:.08em">目标</div>
        </div>
      </div>`;
      const svg = el.querySelector(".d-svg"), ring = el.querySelector(".d-r"), dg = el.querySelector(".d-dg"), lines = [];
      for (let i = 0; i < 60; i++) {
        const a = (-135 + i / 59 * 270 - 90) * Math.PI / 180, maj = i % 5 === 0, r1 = maj ? 96 : 103, r2 = 113;
        const ln = document.createElementNS(svgNS, "line");
        ln.setAttribute("x1", 118 + Math.cos(a) * r1);
        ln.setAttribute("y1", 118 + Math.sin(a) * r1);
        ln.setAttribute("x2", 118 + Math.cos(a) * r2);
        ln.setAttribute("y2", 118 + Math.sin(a) * r2);
        ln.setAttribute("stroke-width", maj ? "2.2" : "1.4");
        ln.setAttribute("stroke-linecap", "round");
        svg.appendChild(ln);
        lines.push({ i, ln, maj });
      }
      return (T) => {
        const u = (1 - Math.cos(T / DUR2 * Math.PI * 2)) * 0.5, norm = lerp(0.18, 0.86, easeApple(u));
        dg.textContent = lerp(18, 26, norm).toFixed(1) + "\xB0";
        ring.style.transform = `rotate(${lerp(-135, 135, norm)}deg)`;
        const act = norm * 59;
        lines.forEach((it) => {
          const hb = Math.exp(-Math.pow((it.i - act) / 3.5, 2));
          it.ln.setAttribute("stroke", it.i <= act && hb > 0.35 ? palette.accent : palette.ink);
          it.ln.setAttribute("opacity", it.i <= act ? 0.55 + hb * 0.45 : it.maj ? 0.2 : 0.1);
        });
      };
    },
    // 4.6 Variable Weight Typography Wave
    "4.6"(el) {
      el.innerHTML = `<div style="display:flex;gap:3px;font-size:66px;letter-spacing:.02em;color:var(--ink)">${"PRECISION".split("").map((c, i) => `<span class="d-c${i}" style="display:inline-block;transform-origin:center bottom">${c}</span>`).join("")}</div>`;
      const cs = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => el.querySelector(`.d-c${i}`));
      return (T) => {
        const pos = 4 + Math.sin(T / DUR2 * Math.PI * 2) * 5.2;
        cs.forEach((sp, i) => {
          const g = Math.exp(-Math.pow((i - pos) / 1.85, 2)), w = Math.round(lerp(220, 860, g));
          sp.style.fontWeight = w;
          sp.style.fontVariationSettings = `'wght' ${w}`;
          sp.style.opacity = lerp(0.32, 1, g);
          sp.style.transform = `scale(${lerp(0.95, 1.06, g)}, ${lerp(0.96, 1.07, g)})`;
        });
      };
    }
  };

  // continuity-craft-original/src/demos/engine-5-6.js
  var DUR3 = 6;
  function createGLProgram(gl, vsSrc, fsSrc) {
    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        console.warn("Shader error:", gl.getShaderInfoLog(s));
        return null;
      }
      return s;
    };
    const vs = compile(gl.VERTEX_SHADER, vsSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return null;
    const p = gl.createProgram();
    gl.attachShader(p, vs);
    gl.attachShader(p, fs);
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
    return p;
  }
  var QUAD_VS = `#version 300 es
layout(location=0) in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;
  function drawLiquidGlassBackdrop(ctx, w, h) {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, palette.surface);
    grad.addColorStop(0.55, palette.haze);
    grad.addColorStop(1, palette.soft);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(13,13,15,0.06)";
    ctx.lineWidth = 1;
    for (let x = 40; x < w; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 35; y < h; y += 35) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    const orb1 = ctx.createRadialGradient(w * 0.28, h * 0.36, 10, w * 0.28, h * 0.36, 155);
    orb1.addColorStop(0, palette.mint+"98");
    orb1.addColorStop(0.6, "rgba(14,165,233,0.16)");
    orb1.addColorStop(1, "rgba(59,158,255,0)");
    ctx.fillStyle = orb1;
    ctx.fillRect(0, 0, w, h);
    const orb2 = ctx.createRadialGradient(w * 0.72, h * 0.62, 10, w * 0.72, h * 0.62, 145);
    orb2.addColorStop(0, palette.sky+"75");
    orb2.addColorStop(0.6, "rgba(244,63,94,0.15)");
    orb2.addColorStop(1, "rgba(249,115,22,0)");
    ctx.fillStyle = orb2;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = palette.ink;
    ctx.font = "600 13px " + palette.font;
    ctx.fillText("FOLDLIGHT  /  05.1", 42, 62);
    ctx.font = "700 66px " + palette.font;
    ctx.fillText("折光透镜", 38, 178);
    ctx.fillStyle = palette.muted;
    ctx.font = "500 22px " + palette.font;
    ctx.fillText("移动光标，观察文字与光线的折射", 42, 224);
    const cols = [palette.ink, palette.sky, palette.accent, palette.sun, palette.mint];
    cols.forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.roundRect(42 + i * 54, 266, 42, 14, 7);
      ctx.fill();
    });
  }
  function drawFlutedPoster(ctx, w, h) {
    ctx.fillStyle = "#0A0A0D";
    ctx.fillRect(0, 0, w, h);
    const sp = ctx.createRadialGradient(w * 0.5, h * 0.46, 12, w * 0.5, h * 0.46, 210);
    sp.addColorStop(0, palette.sun);
    sp.addColorStop(0.42, palette.accent);
    sp.addColorStop(0.76, palette.deep);
    sp.addColorStop(1, "#0A0A0D");
    ctx.fillStyle = sp;
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.48, 130, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#FAFAF8";
    ctx.textAlign = "center";
    ctx.font = "700 68px " + palette.font;
    ctx.fillText("折光", w * 0.5, h * 0.55);
    ctx.fillStyle = "rgba(250,250,248,0.68)";
    ctx.font = "500 15px " + palette.font;
    ctx.fillText("竖纹玻璃 · 移动光标改变折射", w * 0.5, h * 0.67);
  }
  var DEMOS_5_6 = {
    // 5.1 WebGL2 Liquid Glass Lens
    "5.1"(el) {
      const cvs = document.createElement("canvas");
      cvs.width = STAGE_W;
      cvs.height = STAGE_H;
      cvs.style.cssText = "width:560px;height:350px;display:block;";
      el.appendChild(cvs);
      const bg = document.createElement("canvas");
      bg.width = STAGE_W;
      bg.height = STAGE_H;
      drawLiquidGlassBackdrop(bg.getContext("2d"), STAGE_W, STAGE_H);
      const gl = cvs.getContext("webgl2", { antialias: true, alpha: false, premultipliedAlpha: false });
      if (!gl) {
        const ctx = cvs.getContext("2d");
        return (T) => {
          ctx.drawImage(bg, 0, 0);
          const t = T % DUR3;
          const x = 140 + 280 * (0.5 + 0.5 * Math.sin(t * Math.PI * 2 / DUR3));
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(x - 85, 118, 170, 114, 57);
          ctx.fillStyle = "rgba(255,255,255,0.45)";
          ctx.fill();
          ctx.strokeStyle = "rgba(255,255,255,0.9)";
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.restore();
        };
      }
      const FS = `#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 fragColor;
uniform sampler2D u_tex;
uniform vec2 u_res;
uniform vec2 u_center;
uniform vec2 u_half;
uniform float u_rad;
uniform float u_flat;

float sdRoundBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

void main() {
  vec2 px = v_uv * u_res;
  vec2 uv = vec2(v_uv.x, 1.0 - v_uv.y);
  vec2 p = px - u_center;
  float d = sdRoundBox(p, u_half, u_rad);

  // Ambient drop shadow beneath glass lens
  float dSh = sdRoundBox(p - vec2(0.0, 12.0), u_half * 0.98, u_rad);
  float sh = smoothstep(32.0, -4.0, dSh) * 0.16;
  vec3 baseCol = texture(u_tex, uv).rgb * (1.0 - sh);

  if (d > 1.5) {
    fragColor = vec4(baseCol, 1.0);
    return;
  }

  if (u_flat > 0.5) {
    // Naive Default AI mode: flat frosted white overlay, zero refraction or RGB dispersion
    vec3 flatCol = mix(texture(u_tex, uv).rgb, vec3(0.98), 0.52);
    float aaF = smoothstep(1.2, -0.8, d);
    fragColor = vec4(mix(baseCol, flatCol, aaF), 1.0);
    return;
  }

  // Analytical SDF gradient for convex glass bevel normal
  vec2 e = vec2(1.2, 0.0);
  vec2 grad = normalize(vec2(
    sdRoundBox(p + e.xy, u_half, u_rad) - sdRoundBox(p - e.xy, u_half, u_rad),
    sdRoundBox(p + e.yx, u_half, u_rad) - sdRoundBox(p - e.yx, u_half, u_rad)
  ) + 1e-5);

  float edge = clamp(1.0 + d / 32.0, 0.0, 1.0);
  float bend = pow(edge, 2.4) * 26.0;
  vec2 refractPx = -grad * bend;

  // RGB chromatic dispersion at the lens bezel
  vec2 uvR = clamp((px + refractPx * 1.14) / u_res, 0.002, 0.998);
  vec2 uvG = clamp((px + refractPx * 1.00) / u_res, 0.002, 0.998);
  vec2 uvB = clamp((px + refractPx * 0.86) / u_res, 0.002, 0.998);
  uvR.y = 1.0 - uvR.y; uvG.y = 1.0 - uvG.y; uvB.y = 1.0 - uvB.y;

  // Subtle frosted sampling in interior
  vec3 col;
  col.r = texture(u_tex, uvR).r;
  col.g = texture(u_tex, uvG).g;
  col.b = texture(u_tex, uvB).b;

  // Subtle internal brighten + top-left directional Fresnel rim
  float fresnel = pow(edge, 3.8);
  float rimLight = clamp(dot(grad, normalize(vec2(-0.65, -0.76))) * 0.5 + 0.5, 0.0, 1.0);
  col = mix(col, vec3(1.0), 0.11 + fresnel * (0.28 + 0.42 * rimLight));

  // Crisp inner hairline rim
  float ring = smoothstep(2.6, 0.6, abs(d + 1.0));
  col = mix(col, vec3(1.0), ring * 0.72);

  float aa = smoothstep(1.2, -0.8, d);
  fragColor = vec4(mix(baseCol, col, aa), 1.0);
}`;
      const prog = createGLProgram(gl, QUAD_VS, FS);
      const vbo = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bg);
      const uRes = gl.getUniformLocation(prog, "u_res");
      const uCenter = gl.getUniformLocation(prog, "u_center");
      const uHalf = gl.getUniformLocation(prog, "u_half");
      const uRad = gl.getUniformLocation(prog, "u_rad");
      const uFlat = gl.getUniformLocation(prog, "u_flat");
      const ptr = attachStagePointer(el);
      return {
        tick(T, mode = "after") {
          ptr.update();
          const t = T % DUR3;
          const phase = t / DUR3 * Math.PI * 2;
          const cx = ptr.active ? clamp(ptr.sx, 96, STAGE_W - 96) : STAGE_W * 0.5 + Math.sin(phase) * 142;
          const cy = ptr.active ? clamp(ptr.sy, 64, STAGE_H - 64) : STAGE_H * 0.5 + Math.sin(phase * 2) * 34;
          const stretch = mode === "before" ? 0 : ptr.active ? clamp(Math.abs(ptr.vx) * 0.018, 0, 14) : Math.abs(Math.cos(phase)) * 12;
          gl.viewport(0, 0, STAGE_W, STAGE_H);
          gl.useProgram(prog);
          gl.uniform2f(uRes, STAGE_W, STAGE_H);
          gl.uniform2f(uCenter, cx, STAGE_H - cy);
          gl.uniform2f(uHalf, 96 + stretch, 58 - stretch * 0.25);
          gl.uniform1f(uRad, 56);
          gl.uniform1f(uFlat, mode === "before" ? 1 : 0);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        },
        destroy() {
          ptr.destroy();
          gl.getExtension("WEBGL_lose_context")?.loseContext();
        }
      };
    },
    // 5.2 Fluted Glass Curtain (WebGL2)
    "5.2"(el) {
      const cvs = document.createElement("canvas");
      cvs.width = STAGE_W;
      cvs.height = STAGE_H;
      cvs.style.cssText = "width:560px;height:350px;display:block;";
      el.appendChild(cvs);
      const bg = document.createElement("canvas");
      bg.width = STAGE_W;
      bg.height = STAGE_H;
      drawFlutedPoster(bg.getContext("2d"), STAGE_W, STAGE_H);
      const gl = cvs.getContext("webgl2", { antialias: true, alpha: false });
      if (!gl) {
        const ctx = cvs.getContext("2d");
        return () => ctx.drawImage(bg, 0, 0);
      }
      const FS = `#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 fragColor;
uniform sampler2D u_tex;
uniform float u_cut;
uniform float u_ribs;

void main() {
  vec2 uv = vec2(v_uv.x, 1.0 - v_uv.y);
  float mask = smoothstep(u_cut - 0.012, u_cut + 0.012, v_uv.x);
  vec3 clearCol = texture(u_tex, uv).rgb;

  if (u_ribs < 0.5) {
    // Naive Default AI mode: flat dimmed overlay with zero cylindrical glass refraction
    vec3 flatDim = mix(clearCol, vec3(0.05, 0.05, 0.07), 0.72);
    fragColor = vec4(mix(clearCol, flatDim, mask), 1.0);
    return;
  }

  float rib = fract(v_uv.x * u_ribs);
  float cyl = (rib - 0.5) * 2.0; // -1..1 across each vertical flute
  float shift = cyl * 0.024;
  float spec = pow(max(0.0, 1.0 - abs(cyl + 0.35)), 6.0) * 0.22;
  float groove = smoothstep(0.92, 1.0, abs(cyl)) * 0.28;

  vec2 uvR = vec2(clamp(uv.x + shift * 1.15, 0.002, 0.998), uv.y);
  vec2 uvG = vec2(clamp(uv.x + shift * 1.00, 0.002, 0.998), uv.y);
  vec2 uvB = vec2(clamp(uv.x + shift * 0.85, 0.002, 0.998), uv.y);

  vec3 glass;
  glass.r = texture(u_tex, uvR).r;
  glass.g = texture(u_tex, uvG).g;
  glass.b = texture(u_tex, uvB).b;
  glass = glass * (1.0 - groove) + vec3(spec) + vec3(0.03, 0.035, 0.045);

  // Bright edge line of glass pane
  float edgeLine = smoothstep(0.006, 0.0, abs(v_uv.x - u_cut)) * 0.7;
  vec3 outCol = mix(clearCol, glass, mask) + vec3(edgeLine);
  fragColor = vec4(outCol, 1.0);
}`;
      const prog = createGLProgram(gl, QUAD_VS, FS);
      const vbo = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bg);
      const uCut = gl.getUniformLocation(prog, "u_cut");
      const uRibs = gl.getUniformLocation(prog, "u_ribs");
      const ptr = attachStagePointer(el);
      return {
        tick(T, mode = "after") {
          ptr.update();
          const t = T % DUR3;
          const p = openHoldClose(t, 0.45, 1.45, 3.25, 1.45);
          const cut = ptr.active ? clamp(ptr.ux, 0.08, 0.92) : lerp(0.86, 0.14, p);
          gl.viewport(0, 0, STAGE_W, STAGE_H);
          gl.useProgram(prog);
          gl.uniform1f(uCut, cut);
          gl.uniform1f(uRibs, mode === "before" ? 0 : 22);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        },
        destroy() {
          ptr.destroy();
          gl.getExtension("WEBGL_lose_context")?.loseContext();
        }
      };
    },
    // 5.3 Node-Graph Elastic Wire
    "5.3"(el) {
      const uid = "ng-" + Math.random().toString(36).slice(2, 7);
      el.innerHTML = `
      <div style="position:relative;width:520px;height:300px">
        <svg width="520" height="300" viewBox="0 0 520 300" style="position:absolute;inset:0;overflow:visible">
          <defs>
            <linearGradient id="${uid}" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#3B9EFF"/>
              <stop offset="100%" stop-color="#10B981"/>
            </linearGradient>
          </defs>
          <path class="d-wire-bg" d="" fill="none" stroke="rgba(13,13,15,0.12)" stroke-width="4" stroke-linecap="round"/>
          <path class="d-wire" d="" fill="none" stroke="url(#${uid})" stroke-width="2.6" stroke-linecap="round"/>
          <circle class="d-pulse1" r="4.5" fill="#3B9EFF"/>
          <circle class="d-pulse2" r="3.5" fill="#10B981"/>
        </svg>
        <div class="d-n1" style="position:absolute;width:154px;padding:12px 14px;border-radius:16px;background:var(--surface);border:0;box-shadow:var(--lift)">
          <div style="font-size:10px;font-weight:600;color:var(--accent);letter-spacing:.04em">触发条件</div>
          <div style="font-size:14px;font-weight:600;color:var(--ink);margin-top:2px">部署完成</div>
          <div style="font-size:11px;color:var(--muted);margin-top:4px">main \xB7 sha 84f2a</div>
          <div style="position:absolute;right:-6px;top:50%;transform:translateY(-50%);width:12px;height:12px;border-radius:99px;background:var(--accent);border:2.5px solid #FFF;box-shadow:var(--lift)"></div>
        </div>
        <div class="d-n2" style="position:absolute;left:344px;top:114px;width:156px;padding:12px 14px;border-radius:16px;background:var(--surface);border:0;box-shadow:var(--lift)">
          <div style="font-size:10px;font-weight:600;color:var(--accent);letter-spacing:.04em">执行动作</div>
          <div style="font-size:14px;font-weight:600;color:var(--ink);margin-top:2px">预热边缘缓存</div>
          <div style="font-size:11px;color:var(--muted);margin-top:4px">38 个地区 \xB7 12ms</div>
          <div style="position:absolute;left:-6px;top:50%;transform:translateY(-50%);width:12px;height:12px;border-radius:99px;background:var(--accent);border:2.5px solid #FFF;box-shadow:var(--lift)"></div>
        </div>
      </div>`;
      const n1 = el.querySelector(".d-n1"), wire = el.querySelector(".d-wire"), wbg = el.querySelector(".d-wire-bg");
      const p1 = el.querySelector(".d-pulse1"), p2 = el.querySelector(".d-pulse2");
      const cubicPt = (t, x0, y0, cx1, cy1, cx2, cy2, x1, y1) => {
        const m = 1 - t;
        return [
          m * m * m * x0 + 3 * m * m * t * cx1 + 3 * m * t * t * cx2 + t * t * t * x1,
          m * m * m * y0 + 3 * m * m * t * cy1 + 3 * m * t * t * cy2 + t * t * t * y1
        ];
      };
      return (T) => {
        const t = T % DUR3;
        const ph = t / DUR3 * Math.PI * 2;
        const nx = 34 + Math.sin(ph) * 26;
        const ny = 108 + Math.cos(ph * 1) * 64;
        n1.style.left = nx + "px";
        n1.style.top = ny + "px";
        const x0 = nx + 154, y0 = ny + 38;
        const x1 = 344, y1 = 152;
        const dx = Math.max(60, Math.abs(x1 - x0) * 0.55);
        const cx1 = x0 + dx, cy1 = y0;
        const cx2 = x1 - dx, cy2 = y1;
        const d = `M ${x0} ${y0} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${x1} ${y1}`;
        wire.setAttribute("d", d);
        wbg.setAttribute("d", d);
        const u1 = t * 0.55 % 1;
        const u2 = (t * 0.55 + 0.5) % 1;
        const [ax, ay] = cubicPt(u1, x0, y0, cx1, cy1, cx2, cy2, x1, y1);
        const [bx, by] = cubicPt(u2, x0, y0, cx1, cy1, cx2, cy2, x1, y1);
        p1.setAttribute("cx", ax);
        p1.setAttribute("cy", ay);
        p2.setAttribute("cx", bx);
        p2.setAttribute("cy", by);
      };
    },
    // 5.4 Optical Color Loupe
    "5.4"(el) {
      el.innerHTML = `
      <div style="position:relative;width:440px;height:256px">
        <canvas class="d-sw" width="440" height="256" style="width:440px;height:256px;border-radius:18px;display:block;border:1px solid rgba(255,255,255,.12)"></canvas>
        <div class="d-loupe" style="position:absolute;width:106px;height:106px;border-radius:999px;border:2.5px solid #FAFAF8;box-shadow:0 16px 36px rgba(0,0,0,.55),0 0 0 1px rgba(0,0,0,.35);overflow:hidden;transform:translate(-50%,-50%)">
          <canvas class="d-zoom" width="106" height="106" style="width:106px;height:106px;display:block"></canvas>
          <div style="position:absolute;left:50%;top:50%;width:15px;height:15px;transform:translate(-50%,-50%);border:2px solid #FFF;box-shadow:0 0 0 1px rgba(0,0,0,.6);border-radius:2px"></div>
        </div>
        <div class="d-hex" style="position:absolute;padding:5px 10px;border-radius:99px;background:#0A0A0D;border:1px solid rgba(255,255,255,.16);color:#FAFAF8;font-family:var(--mono);font-size:11px;font-weight:600;display:flex;align-items:center;gap:6px;transform:translate(-50%, 62px);box-shadow:0 10px 24px rgba(0,0,0,.45)">
          <span class="d-dot" style="width:9px;height:9px;border-radius:99px"></span>
          <span class="d-code">#3B9EFF</span>
        </div>
      </div>`;
      const sw = el.querySelector(".d-sw"), sctx = sw.getContext("2d", { willReadFrequently: true });
      const zm = el.querySelector(".d-zoom"), zctx = zm.getContext("2d");
      const loupe = el.querySelector(".d-loupe"), hexBox = el.querySelector(".d-hex");
      const dot = el.querySelector(".d-dot"), code = el.querySelector(".d-code");
      const g1 = sctx.createLinearGradient(0, 0, 440, 256);
      g1.addColorStop(0, "#1D4ED8");
      g1.addColorStop(0.32, palette.accent);
      g1.addColorStop(0.64, "#10B981");
      g1.addColorStop(1, "#F59E0B");
      sctx.fillStyle = g1;
      sctx.fillRect(0, 0, 440, 256);
      const g2 = sctx.createRadialGradient(310, 80, 8, 310, 80, 170);
      g2.addColorStop(0, "rgba(244,63,94,0.85)");
      g2.addColorStop(1, "rgba(244,63,94,0)");
      sctx.fillStyle = g2;
      sctx.fillRect(0, 0, 440, 256);
      sctx.strokeStyle = "rgba(255,255,255,0.45)";
      sctx.lineWidth = 5;
      for (let r = 34; r <= 120; r += 26) {
        sctx.beginPath();
        sctx.arc(220, 128, r, 0, Math.PI * 2);
        sctx.stroke();
      }
      const toHex = (r, g, b) => "#" + [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("").toUpperCase();
      const ptr = attachStagePointer(el);
      return {
        tick(T) {
          ptr.update();
          const t = T % DUR3;
          const ph = t / DUR3 * Math.PI * 2;
          const cx = ptr.active ? Math.round(clamp(ptr.sx - 60, 14, 426)) : Math.round(220 + Math.sin(ph) * 124);
          const cy = ptr.active ? Math.round(clamp(ptr.sy - 47, 14, 242)) : Math.round(128 + Math.sin(ph * 2) * 52);
          loupe.style.left = hexBox.style.left = cx + "px";
          loupe.style.top = hexBox.style.top = cy + "px";
          const cell = 106 / 7;
          const img = sctx.getImageData(cx - 3, cy - 3, 7, 7).data;
          zctx.clearRect(0, 0, 106, 106);
          for (let j = 0; j < 7; j++) {
            for (let i = 0; i < 7; i++) {
              const idx = (j * 7 + i) * 4;
              zctx.fillStyle = `rgb(${img[idx]},${img[idx + 1]},${img[idx + 2]})`;
              zctx.fillRect(i * cell, j * cell, cell + 0.5, cell + 0.5);
            }
          }
          zctx.strokeStyle = "rgba(255,255,255,0.22)";
          zctx.lineWidth = 1;
          for (let k = 1; k < 7; k++) {
            zctx.beginPath();
            zctx.moveTo(k * cell, 0);
            zctx.lineTo(k * cell, 106);
            zctx.stroke();
            zctx.beginPath();
            zctx.moveTo(0, k * cell);
            zctx.lineTo(106, k * cell);
            zctx.stroke();
          }
          const cIdx = (3 * 7 + 3) * 4;
          const hex = toHex(img[cIdx], img[cIdx + 1], img[cIdx + 2]);
          dot.style.background = hex;
          code.textContent = hex;
        },
        destroy() {
          ptr.destroy();
        }
      };
    },
    // 5.5 Stereo Depth Card (VisionOS 3-plane parallax)
    "5.5"(el) {
      el.innerHTML = `
      <div style="perspective:920px;width:360px;height:230px;display:flex;align-items:center;justify-content:center">
        <div class="d-card" style="position:relative;width:330px;height:208px;border-radius:24px;transform-style:preserve-3d;background:linear-gradient(145deg,var(--surface),var(--field));border:0;box-shadow:var(--lift)">
          <div class="d-glare" style="position:absolute;inset:0;border-radius:24px;pointer-events:none;overflow:hidden">
            <div class="d-sheen" style="position:absolute;width:240px;height:240px;border-radius:999px;background:radial-gradient(circle,var(--soft),rgba(59,158,255,.16) 46%,transparent 72%);transform:translate(-50%,-50%)"></div>
          </div>
          <div style="position:absolute;inset:20px;transform:translateZ(24px);display:flex;flex-direction:column;justify-content:space-between;pointer-events:none">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span style="font-size:11px;font-weight:600;letter-spacing:.08em;color:var(--muted)">折光会员卡</span>
              <span style="width:26px;height:26px;border-radius:99px;background:var(--surface);display:flex;align-items:center;justify-content:center;color:var(--ink);font-size:12px">\u2726</span>
            </div>
            <div>
              <div style="font-size:24px;font-weight:700;letter-spacing:-0.03em;color:var(--ink)">Foldlight Pro</div>
              <div style="font-size:12px;color:var(--muted);margin-top:2px">视差深度 \xB7 0 / 24 / 46px</div>
            </div>
          </div>
          <div style="position:absolute;right:22px;bottom:22px;transform:translateZ(46px);padding:7px 13px;border-radius:99px;background:var(--surface);color:var(--ink);font-size:12px;font-weight:600;box-shadow:var(--lift)">生效中</div>
        </div>
      </div>`;
      const card = el.querySelector(".d-card"), sheen = el.querySelector(".d-sheen");
      return (T) => {
        const t = T % DUR3;
        const ph = t / DUR3 * Math.PI * 2;
        const ry = Math.sin(ph) * 15;
        const rx = Math.cos(ph) * 10;
        card.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
        sheen.style.left = 50 + Math.sin(ph) * 34 + "%";
        sheen.style.top = 50 - Math.cos(ph) * 34 + "%";
      };
    },
    // 5.6 Magnetic Vector Field (15×8 Dot Matrix Canvas)
    "5.6"(el) {
      const cvs = document.createElement("canvas");
      cvs.width = STAGE_W;
      cvs.height = STAGE_H;
      cvs.style.cssText = "width:560px;height:350px;display:block;";
      el.appendChild(cvs);
      const ctx = cvs.getContext("2d");
      const cols = 15, rows = 8;
      const ox = 64, oy = 56, sx = (STAGE_W - 128) / (cols - 1), sy = (STAGE_H - 112) / (rows - 1);
      const ptr = attachStagePointer(el);
      return {
        tick(T) {
          ptr.update();
          const t = T % DUR3;
          const ph = t / DUR3 * Math.PI * 2;
          const ax = ptr.active ? ptr.sx : STAGE_W * 0.5 + Math.sin(ph) * 165;
          const ay = ptr.active ? ptr.sy : STAGE_H * 0.5 + Math.sin(ph * 2) * 66;
          ctx.fillStyle = palette.haze;
          ctx.fillRect(0, 0, STAGE_W, STAGE_H);
          const halo = ctx.createRadialGradient(ax, ay, 4, ax, ay, 118);
          halo.addColorStop(0, palette.accent+"38");
          halo.addColorStop(1, palette.accent+"00");
          ctx.fillStyle = halo;
          ctx.fillRect(0, 0, STAGE_W, STAGE_H);
          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              const bx = ox + c * sx;
              const by = oy + r * sy;
              const dx = ax - bx, dy = ay - by;
              const dist = Math.hypot(dx, dy);
              const influence = Math.exp(-(dist * dist) / (98 * 98));
              const pull = influence * 14;
              const px = bx + (dist > 0.1 ? dx / dist * pull : 0);
              const py = by + (dist > 0.1 ? dy / dist * pull : 0);
              const rad = 2.6 + influence * 3.4;
              ctx.beginPath();
              ctx.arc(px, py, rad, 0, Math.PI * 2);
              ctx.fillStyle = palette.accent;
              ctx.globalAlpha = 0.30 + influence * 0.70;
              ctx.fill();
            }
          }
          ctx.globalAlpha = 1;
          ctx.beginPath();
          ctx.arc(ax, ay, 11, 0, Math.PI * 2);
          ctx.strokeStyle = palette.accent;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        },
        destroy() {
          ptr.destroy();
        }
      };
    },
    // 6.1 Organic Harmonic Voice Wave
    "6.1"(el) {
      const cvs = document.createElement("canvas");
      cvs.width = STAGE_W;
      cvs.height = STAGE_H;
      cvs.style.cssText = "width:560px;height:350px;display:block;";
      el.appendChild(cvs);
      const ctx = cvs.getContext("2d");
      const strands = [
        { amp: 86, freq: 1.9, spd: 2.6, color: palette.accent, width: 3.2 },
        { amp: 68, freq: 2.7, spd: -2.1, color: palette.sky, width: 2.2 },
        { amp: 52, freq: 3.5, spd: 3.3, color: palette.muted, width: 1.6 }
      ];
      return (T) => {
        const t = T % DUR3;
        const ph = t / DUR3 * Math.PI * 2;
        const energy = 0.42 + 0.58 * (0.5 + 0.5 * Math.sin(ph * 2 - 0.6));
        ctx.fillStyle = palette.haze;
        ctx.fillRect(0, 0, STAGE_W, STAGE_H);
        ctx.save();
        if (palette.dark) ctx.globalCompositeOperation = "lighter";
        strands.forEach((s, idx) => {
          ctx.beginPath();
          for (let x = 24; x <= STAGE_W - 24; x += 4) {
            const u = (x - 24) / (STAGE_W - 48);
            const env = Math.sin(u * Math.PI);
            const bell = env * env;
            const y = STAGE_H * 0.5 + Math.sin(u * Math.PI * 2 * s.freq + ph * s.spd + idx) * s.amp * bell * energy + Math.sin(u * Math.PI * 2 * (s.freq * 1.7) - ph * 1.5) * (s.amp * 0.25) * bell * energy;
            if (x === 24) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = s.color;
          ctx.lineWidth = s.width;
          ctx.lineCap = "round";
          ctx.stroke();
        });
        ctx.restore();
        ctx.fillStyle = palette.muted;
        ctx.font = "500 12px " + palette.font;
        ctx.textAlign = "center";
        ctx.fillText("声音输入 · 48 kHz", STAGE_W * 0.5, STAGE_H - 28);
      };
    },
    // 6.2 Crosshair Sparkline Scrub
    "6.2"(el) {
      const pts = [22, 30, 26, 44, 38, 56, 52, 68, 63, 84, 78, 92, 88, 98];
      const W = 400, H = 128;
      const coords = pts.map((v, i) => [
        i / (pts.length - 1) * W,
        H - v / 105 * H
      ]);
      const pathD = coords.map((p, i) => `${i === 0 ? "M" : "L"} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
      const areaD = `${pathD} L ${W} ${H} L 0 ${H} Z`;
      const uid = "sp-" + Math.random().toString(36).slice(2, 7);
      el.innerHTML = `
      <div style="width:448px;padding:22px 24px;border-radius:var(--panel);background:var(--surface);border:0;box-shadow:var(--lift)">
        <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:14px">
          <div>
            <div style="font-size:12px;color:var(--muted);font-weight:500">近 14 天净收入</div>
            <div class="d-val" style="font-size:30px;font-weight:700;letter-spacing:-0.03em;font-variant-numeric:tabular-nums;color:var(--ink)">$48,920</div>
          </div>
          <div class="d-day" style="font-size:12px;font-weight:600;padding:4px 10px;border-radius:99px;background:var(--soft);color:var(--accent)">第 10 天</div>
        </div>
        <div style="position:relative;width:${W}px;height:${H}px">
          <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="overflow:visible;display:block">
            <defs>
              <linearGradient id="${uid}" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="rgba(59,158,255,0.22)"/>
                <stop offset="100%" stop-color="rgba(59,158,255,0)"/>
              </linearGradient>
            </defs>
            <path d="${areaD}" fill="url(#${uid})"/>
            <path d="${pathD}" fill="none" stroke="var(--ink)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
            <line class="d-ln" x1="0" y1="0" x2="0" y2="${H}" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3 3"/>
            <circle class="d-pt" cx="0" cy="0" r="5.5" fill="var(--accent)" stroke="#FFF" stroke-width="2.5"/>
          </svg>
        </div>
      </div>`;
      const ln = el.querySelector(".d-ln"), pt = el.querySelector(".d-pt");
      const val = el.querySelector(".d-val"), day = el.querySelector(".d-day");
      const ptr = attachStagePointer(el);
      return {
        tick(T) {
          ptr.update();
          const t = T % DUR3;
          const p = ptr.active ? clamp((ptr.sx - 80) / 400, 0, 1) : openHoldClose(t, 0.5, 2.2, 3.2, 2);
          const idxF = p * (pts.length - 1);
          const i0 = Math.floor(idxF), i1 = Math.min(pts.length - 1, i0 + 1);
          const frac = idxF - i0;
          const x = lerp(coords[i0][0], coords[i1][0], frac);
          const y = lerp(coords[i0][1], coords[i1][1], frac);
          const v = lerp(pts[i0], pts[i1], frac);
          ln.setAttribute("x1", x);
          ln.setAttribute("x2", x);
          pt.setAttribute("cx", x);
          pt.setAttribute("cy", y);
          val.textContent = "$" + Math.round(18e3 + v * 420).toLocaleString();
          day.textContent = `第 ${Math.round(idxF) + 1} 天`;
        },
        destroy() {
          ptr.destroy();
        }
      };
    },
    // 6.3 Kinetic Text Scramble Decode
    "6.3"(el) {
      const words = ["FOLDLIGHT ", "PRECISION ", "SPATIAL UI"];
      const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+-";
      el.innerHTML = `
      <div style="display:flex;flex-direction:column;align-items:center;gap:14px">
        <div style="font-size:11px;letter-spacing:.14em;color:var(--muted);font-weight:600">折光 · 文字解码</div>
        <div class="d-txt" style="font-family:var(--mono);font-size:44px;font-weight:700;letter-spacing:.06em;color:var(--ink)">FOLDLIGHT </div>
        <div style="width:260px;height:3px;border-radius:99px;background:var(--field);overflow:hidden">
          <div class="d-bar" style="height:100%;background:var(--accent);border-radius:99px"></div>
        </div>
      </div>`;
      const txt = el.querySelector(".d-txt"), bar = el.querySelector(".d-bar");
      return (T) => {
        const t = T % DUR3;
        const seg = DUR3 / words.length;
        const wIdx = Math.floor(t / seg) % words.length;
        const local = t % seg / seg;
        const target = words[wIdx];
        const reveal = clamp(local / 0.45, 0, 1);
        const resolved = Math.floor(reveal * target.length);
        let out = "";
        for (let i = 0; i < target.length; i++) {
          if (i < resolved) {
            out += target[i];
          } else if (target[i] === " ") {
            out += " ";
          } else {
            const seed = Math.floor(T * 24 + i * 7) % glyphs.length;
            out += glyphs[seed];
          }
        }
        txt.textContent = out;
        bar.style.width = (reveal * 100).toFixed(1) + "%";
      };
    },
    // 6.4 Concentric Activity Rings
    "6.4"(el) {
      const rings = [
        { r: 96, color: "#FF375F", bg: "rgba(255,55,95,0.18)", target: 0.86, label: "Move" },
        { r: 72, color: "#30D158", bg: "rgba(48,209,88,0.18)", target: 0.74, label: "Focus" },
        { r: 48, color: "#3B9EFF", bg: "rgba(59,158,255,0.20)", target: 0.92, label: "Craft" }
      ];
      el.innerHTML = `
      <div style="display:flex;align-items:center;gap:36px">
        <svg width="232" height="232" viewBox="-116 -116 232 232">
          ${rings.map((rg, i) => {
        const c = 2 * Math.PI * rg.r;
        return `
              <circle r="${rg.r}" fill="none" stroke="${rg.bg}" stroke-width="16"/>
              <circle class="d-rg-${i}" r="${rg.r}" fill="none" stroke="${rg.color}" stroke-width="16" stroke-linecap="round"
                stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${c.toFixed(2)}" transform="rotate(-90)"/>`;
      }).join("")}
        </svg>
        <div style="display:flex;flex-direction:column;gap:14px">
          ${rings.map((rg, i) => `
            <div>
              <div style="font-size:11px;font-weight:600;color:${rg.color};letter-spacing:.05em">${rg.label.toUpperCase()}</div>
              <div class="d-pct-${i}" style="font-size:24px;font-weight:700;color:var(--ink);font-variant-numeric:tabular-nums">0%</div>
            </div>`).join("")}
        </div>
      </div>`;
      const els = rings.map((rg, i) => ({
        rg,
        c: 2 * Math.PI * rg.r,
        arc: el.querySelector(`.d-rg-${i}`),
        pct: el.querySelector(`.d-pct-${i}`)
      }));
      return (T) => {
        const t = T % DUR3;
        els.forEach((item, i) => {
          const p = openHoldClose(t, 0.3 + i * 0.16, 1.35, 3.6 + i * 0.1, 1.15);
          const val = item.rg.target * p;
          item.arc.setAttribute("stroke-dashoffset", (item.c * (1 - val)).toFixed(2));
          item.pct.textContent = Math.round(val * 100) + "%";
        });
      };
    },
    // 6.5 Spring Ink Calligraphic Stroke
    "6.5"(el) {
      const pathD = "M 54 202 C 92 78, 152 68, 168 158 C 184 248, 248 232, 276 132 C 296 62, 344 74, 358 148 C 372 214, 424 198, 466 118";
      el.innerHTML = `
      <div style="position:relative;width:520px;height:280px">
        <svg width="520" height="280" viewBox="0 0 520 280">
          <path d="${pathD}" fill="none" stroke="rgba(13,13,15,0.08)" stroke-width="10" stroke-linecap="round"/>
          <path class="d-ink" d="${pathD}" fill="none" stroke="var(--ink)" stroke-width="7.5" stroke-linecap="round"/>
          <circle class="d-nib" r="7" fill="var(--accent)" stroke="#FAFAF8" stroke-width="2.5"/>
        </svg>
        <div style="position:absolute;bottom:14px;left:50%;transform:translateX(-50%);font-size:12px;color:var(--muted);font-weight:500">弹性笔迹 · 120 Hz 路径采样</div>
      </div>`;
      const ink = el.querySelector(".d-ink"), nib = el.querySelector(".d-nib");
      const len = 760;
      ink.style.strokeDasharray = len;
      return (T) => {
        const t = T % DUR3;
        const p = openHoldClose(t, 0.4, 2, 3.6, 1.4);
        const total = ink.getTotalLength ? ink.getTotalLength() : len;
        ink.style.strokeDasharray = total;
        ink.style.strokeDashoffset = (total * (1 - p)).toFixed(2);
        if (ink.getPointAtLength) {
          const pt = ink.getPointAtLength(total * p);
          nib.setAttribute("cx", pt.x);
          nib.setAttribute("cy", pt.y);
        }
        nib.style.opacity = p > 0.01 ? 1 : 0;
      };
    },
    // 6.6 Live Waveform Audio Scrubber
    "6.6"(el) {
      const N = 44;
      const heights = Array.from({ length: N }, (_, i) => {
        const u = i / (N - 1);
        return Math.round(14 + 54 * Math.abs(Math.sin(u * 13.4 + 0.5) * Math.cos(u * 4.7)) + i % 3 * 5);
      });
      el.innerHTML = `
      <div style="width:456px;padding:22px 24px;border-radius:var(--panel);background:var(--surface);border:0">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px">
          <div style="display:flex;align-items:center;gap:10px">
            <div style="width:32px;height:32px;border-radius:99px;background:var(--surface);color:var(--ink);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700">\u25B6</div>
            <div>
              <div style="font-size:14px;font-weight:600;color:var(--ink)">语音备忘录 04</div>
              <div style="font-size:11px;color:var(--muted)">折光电台 \xB7 24-bit WAV</div>
            </div>
          </div>
          <div class="d-tm" style="font-family:var(--mono);font-size:12px;color:var(--muted);font-variant-numeric:tabular-nums">00:00 / 00:42</div>
        </div>
        <div style="position:relative;height:84px;display:flex;align-items:center;justify-content:space-between;gap:4px">
          ${heights.map((h, i) => `<div class="d-b" data-h="${h}" style="flex:1;height:${h}px;border-radius:99px;background:var(--field);transition:background-color 80ms linear"></div>`).join("")}
          <div class="d-head" style="position:absolute;top:-4px;bottom:-4px;width:2px;background:var(--surface);border-radius:99px;box-shadow:var(--lift)"></div>
        </div>
      </div>`;
      const bars = [...el.querySelectorAll(".d-b")];
      const head = el.querySelector(".d-head");
      const tm = el.querySelector(".d-tm");
      const ptr = attachStagePointer(el);
      return {
        tick(T) {
          ptr.update();
          const t = T % DUR3;
          const p = ptr.active ? clamp((ptr.sx - 76) / 408, 0, 1) : openHoldClose(t, 0.35, 2.4, 3.25, 2);
          head.style.left = (p * 100).toFixed(2) + "%";
          const sec = Math.round(p * 42);
          tm.textContent = `00:${String(sec).padStart(2, "0")} / 00:42`;
          bars.forEach((b, i) => {
            const u = i / (N - 1);
            const dist = Math.abs(u - p);
            const baseH = Number(b.dataset.h);
            const boost = dist < 0.08 ? Math.cos(dist / 0.08 * Math.PI * 0.5) * 14 : 0;
            b.style.height = (baseH + boost).toFixed(1) + "px";
            b.style.background = u <= p ? palette.accent : palette.line;
          });
        },
        destroy() {
          ptr.destroy();
        }
      };
    }
  };

  // continuity-craft-original/src/demos/engine-7-8.js
  var DUR4 = 6;
  var DEMOS_7_8 = {
    // 7.1 Command Palette Breadcrumb Drill
    "7.1"(el) {
      el.innerHTML = `
      <div class="d-box" style="width:390px;border-radius:18px;background:var(--surface);border:0;box-shadow:var(--lift);overflow:hidden">
        <div style="height:46px;padding:0 16px;border-bottom:1px solid rgba(255,255,255,.08);display:flex;align-items:center;gap:8px">
          <span style="font-size:12px;color:var(--muted)">\u2318K</span>
          <span class="d-bc" style="padding:3px 9px;border-radius:7px;background:var(--soft);color:var(--accent);font-size:12px;font-weight:600;opacity:0;transform:translateX(-8px)">外观 \u203A</span>
          <span class="d-ph" style="font-size:13px;color:var(--muted)">搜索命令…</span>
        </div>
        <div class="d-body" style="position:relative;overflow:hidden;height:152px">
          <div class="d-p1" style="position:absolute;inset:0;padding:8px">
            <div style="padding:9px 12px;border-radius:10px;background:var(--field);color:var(--ink);font-size:13px;font-weight:500;display:flex;justify-content:space-between"><span>外观</span><span style="color:var(--muted)">\u21B5</span></div>
            <div style="padding:9px 12px;border-radius:10px;color:var(--muted);font-size:13px">快捷键</div>
            <div style="padding:9px 12px;border-radius:10px;color:var(--muted);font-size:13px">导出设计变量</div>
          </div>
          <div class="d-p2" style="position:absolute;inset:0;padding:8px">
            <div style="padding:9px 12px;border-radius:10px;background:var(--soft);color:var(--ink);font-size:13px;font-weight:500;display:flex;justify-content:space-between"><span>浅色模式</span><span style="color:var(--accent)">生效中</span></div>
            <div style="padding:9px 12px;border-radius:10px;color:var(--muted);font-size:13px">深色模式</div>
          </div>
        </div>
      </div>`;
      const body = el.querySelector(".d-body"), p1 = el.querySelector(".d-p1"), p2 = el.querySelector(".d-p2");
      const bc = el.querySelector(".d-bc"), ph = el.querySelector(".d-ph");
      return (T) => {
        const t = T % DUR4;
        const p = openHoldClose(t, 0.9, 0.58, 3.4, 0.58);
        body.style.height = lerp(136, 98, p).toFixed(1) + "px";
        p1.style.transform = `translateX(${lerp(0, -64, p).toFixed(1)}px)`;
        p1.style.opacity = clamp(1 - p / 0.34);
        p2.style.transform = `translateX(${lerp(64, 0, p).toFixed(1)}px)`;
        p2.style.opacity = clamp((p - 0.44) / 0.56);
        bc.style.opacity = clamp((p - 0.25) / 0.55);
        bc.style.transform = `translateX(${lerp(-10, 0, p).toFixed(1)}px)`;
        ph.textContent = p > 0.45 ? "选择主题…" : "搜索命令…";
      };
    },
    // 7.2 Safe-Triangle Submenu Hover Intent
    "7.2"(el) {
      el.innerHTML = `
      <div style="position:relative;width:440px;height:230px">
        <div style="position:absolute;left:24px;top:24px;width:170px;padding:6px;border-radius:14px;background:var(--surface);border:0;box-shadow:var(--lift)">
          <div style="padding:8px 11px;border-radius:9px;font-size:13px;color:var(--muted)">新建文件</div>
          <div style="padding:8px 11px;border-radius:9px;font-size:13px;font-weight:600;background:var(--surface);color:var(--ink);display:flex;justify-content:space-between"><span>导出为</span><span>\u203A</span></div>
          <div style="padding:8px 11px;border-radius:9px;font-size:13px;color:var(--muted)">偏好设置</div>
          <div style="padding:8px 11px;border-radius:9px;font-size:13px;color:var(--muted)">归档</div>
        </div>
        <div style="position:absolute;left:212px;top:46px;width:184px;padding:6px;border-radius:14px;background:var(--surface);border:0;box-shadow:var(--lift)">
          <div style="padding:8px 11px;border-radius:9px;font-size:13px;color:var(--muted)">PNG 序列</div>
          <div style="padding:8px 11px;border-radius:9px;font-size:13px;color:var(--muted)">MP4 \xB7 60fps</div>
          <div class="d-sub" style="padding:8px 11px;border-radius:9px;font-size:13px;font-weight:600;color:var(--ink)">设计变量</div>
        </div>
        <svg width="440" height="230" style="position:absolute;inset:0;pointer-events:none">
          <polygon class="d-tri" points="105,82 212,46 212,166" fill="rgba(59,158,255,0.16)" stroke="#3B9EFF" stroke-width="1.5" stroke-dasharray="4 3"/>
        </svg>
        <div class="d-cur" style="position:absolute">${MAC_CURSOR_DARK}</div>
      </div>`;
      const tri = el.querySelector(".d-tri"), cur = el.querySelector(".d-cur"), sub = el.querySelector(".d-sub");
      return (T) => {
        const t = T % DUR4;
        const p = openHoldClose(t, 0.7, 1.5, 3.2, 1.4);
        const cx = lerp(102, 272, p);
        const cy = lerp(82, 134, p);
        cur.style.left = cx + "px";
        cur.style.top = cy + "px";
        const inZone = p > 0.06 && p < 0.72;
        tri.style.opacity = inZone ? 1 : 0.25;
        tri.setAttribute("points", `${Math.min(cx, 200).toFixed(1)},${cy.toFixed(1)} 212,46 212,168`);
        sub.style.background = p > 0.78 ? "rgba(59,158,255,0.16)" : "transparent";
        sub.style.color = p > 0.78 ? palette.accent : palette.ink;
      };
    },
    // 7.3 Snap-to-Grid Alignment Guides
    "7.3"(el) {
      el.innerHTML = `
      <div style="position:relative;width:480px;height:260px">
        <div style="position:absolute;left:56px;top:66px;width:136px;height:126px;border-radius:16px;background:var(--surface);border:0;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:600;color:var(--muted)">图层 A</div>
        <div class="d-guide-h" style="position:absolute;left:32px;right:32px;top:66px;height:1px;background:#F43F5E;opacity:0"></div>
        <div class="d-guide-b" style="position:absolute;left:32px;right:32px;top:192px;height:1px;background:#F43F5E;opacity:0"></div>
        <div class="d-gap" style="position:absolute;left:192px;top:129px;width:24px;height:1px;background:var(--accent);opacity:0">
          <span style="position:absolute;top:-22px;left:50%;transform:translateX(-50%);padding:2px 6px;border-radius:6px;background:var(--accent);color:var(--on);font-size:10px;font-weight:600">24</span>
        </div>
        <div class="d-card" style="position:absolute;width:136px;height:126px;border-radius:16px;background:var(--surface);color:var(--ink);display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:600;box-shadow:var(--lift)">图层 B</div>
      </div>`;
      const card = el.querySelector(".d-card"), gh = el.querySelector(".d-guide-h"), gb = el.querySelector(".d-guide-b"), gap = el.querySelector(".d-gap");
      return (T) => {
        const t = T % DUR4;
        const p = openHoldClose(t, 0.7, 1.1, 3.5, 1.1);
        const snapped = p > 0.86 ? 1 : p;
        const x = lerp(288, 216, snapped);
        const y = lerp(110, 66, snapped);
        card.style.left = x.toFixed(1) + "px";
        card.style.top = y.toFixed(1) + "px";
        const locked = snapped >= 0.99 ? 1 : 0;
        gh.style.opacity = gb.style.opacity = gap.style.opacity = locked;
      };
    },
    // 7.4 Elastic Pull-to-Refresh Droplet
    "7.4"(el) {
      const uid = "ptr-" + Math.random().toString(36).slice(2, 7);
      el.innerHTML = `
      <svg style="position:absolute;width:0;height:0"><defs><filter id="${uid}"><feGaussianBlur in="SourceGraphic" stdDeviation="7" result="b"/><feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" result="g"/><feComposite in="SourceGraphic" in2="g" operator="atop"/></filter></defs></svg>
      <div style="position:relative;width:300px;height:270px;border-radius:26px;background:var(--surface);border:0;overflow:hidden">
        <div style="position:absolute;inset:0;filter:url(#${uid})">
          <div style="position:absolute;left:50%;top:-14px;width:44px;height:28px;transform:translateX(-50%);border-radius:99px;background:var(--accent)"></div>
          <div class="d-drop" style="position:absolute;left:50%;top:12px;width:32px;height:32px;transform:translateX(-50%);border-radius:99px;background:var(--accent)"></div>
        </div>
        <svg class="d-spin" width="18" height="18" viewBox="0 0 24 24" style="position:absolute;left:50%;top:28px;transform:translate(-50%,-50%);opacity:0">
          <circle cx="12" cy="12" r="8" fill="none" stroke="#FAFAF8" stroke-width="2.5" stroke-dasharray="34 18" stroke-linecap="round"/>
        </svg>
        <div class="d-feed" style="position:absolute;left:14px;right:14px;top:18px;display:flex;flex-direction:column;gap:10px">
          <div style="height:56px;border-radius:14px;background:var(--field);padding:12px 14px">
            <div style="width:92px;height:9px;border-radius:99px;background:rgba(255,255,255,.36)"></div>
            <div style="width:168px;height:7px;border-radius:99px;background:var(--field);margin-top:9px"></div>
          </div>
          <div style="height:56px;border-radius:14px;background:var(--field);padding:12px 14px">
            <div style="width:118px;height:9px;border-radius:99px;background:rgba(255,255,255,.26)"></div>
            <div style="width:140px;height:7px;border-radius:99px;background:var(--field);margin-top:9px"></div>
          </div>
          <div style="height:56px;border-radius:14px;background:var(--field)"></div>
        </div>
      </div>`;
      const drop = el.querySelector(".d-drop"), feed = el.querySelector(".d-feed"), spin = el.querySelector(".d-spin");
      return (T) => {
        const t = T % DUR4;
        const pull = openHoldClose(t, 0.5, 1, 3.6, 0.85);
        const y = pull * 64;
        feed.style.transform = `translateY(${y.toFixed(1)}px)`;
        const detached = t >= 1.5 && t <= 3.7;
        drop.style.top = (detached ? 20 : lerp(-12, 26, pull)).toFixed(1) + "px";
        drop.style.transform = `translateX(-50%) scale(${detached ? 1 : lerp(0.75, 1.08, pull).toFixed(2)})`;
        spin.style.opacity = detached ? 1 : 0;
        spin.style.top = "36px";
        spin.style.transform = `translate(-50%,-50%) rotate(${(T * 360).toFixed(0)}deg)`;
      };
    },
    // 7.5 Multi-Select Marquee Lasso
    "7.5"(el) {
      el.innerHTML = `
      <div style="position:relative;width:430px;height:256px">
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;padding:18px">
          ${["Hero.fig", "Motion.tsx", "Glass.glsl", "Tokens.json", "Easing.ts", "Audit.md"].map((name, i) => `
            <div class="d-tile" data-i="${i}" style="height:98px;border-radius:16px;background:var(--surface);border:0;padding:12px;display:flex;flex-direction:column;justify-content:space-between;transition:transform 180ms cubic-bezier(.22,1.14,.36,1),border-color 140ms ease,background-color 140ms ease">
              <div style="width:26px;height:26px;border-radius:8px;background:var(--line)"></div>
              <div style="font-size:12px;font-weight:600;color:var(--ink)">${name}</div>
            </div>`).join("")}
        </div>
        <div class="d-box" style="position:absolute;border:0;background:color-mix(in srgb,var(--accent) 14%,transparent);border-radius:6px;pointer-events:none"></div>
        <div class="d-cur" style="position:absolute">${MAC_CURSOR_DARK}</div>
      </div>`;
      const tiles = [...el.querySelectorAll(".d-tile")];
      const box = el.querySelector(".d-box"), cur = el.querySelector(".d-cur");
      return (T) => {
        const t = T % DUR4;
        const p = openHoldClose(t, 0.6, 1.35, 3.6, 0.9);
        const x0 = 36, y0 = 34;
        const x1 = lerp(x0, 344, p), y1 = lerp(y0, 198, p);
        const w = x1 - x0, h = y1 - y0;
        box.style.left = x0 + "px";
        box.style.top = y0 + "px";
        box.style.width = w.toFixed(1) + "px";
        box.style.height = h.toFixed(1) + "px";
        box.style.opacity = p > 0.03 ? 1 : 0;
        cur.style.left = x1 + "px";
        cur.style.top = y1 + "px";
        tiles.forEach((tile, i) => {
          const col = i % 3, row = Math.floor(i / 3);
          const tx = 18 + col * 136, ty = 18 + row * 112;
          const hit = p > 0.05 && x1 > tx + 10 && y1 > ty + 10;
          tile.style.color = hit ? palette.accent : palette.ink;
          tile.style.background = hit ? palette.soft : palette.surface;
          tile.style.transform = hit ? "scale(0.97)" : "scale(1)";
        });
      };
    },
    // 7.6 Resizable Split-Pane Divider
    "7.6"(el) {
      el.innerHTML = `
      <div style="width:460px;height:242px;border-radius:18px;background:var(--surface);border:0;display:flex;overflow:hidden">
        <div class="d-left" style="padding:16px;background:var(--field);display:flex;flex-direction:column;justify-content:space-between;overflow:hidden">
          <div style="font-size:11px;font-weight:600;color:var(--muted);letter-spacing:.06em">属性面板</div>
          <div class="d-lw" style="font-family:var(--mono);font-size:18px;font-weight:600;color:var(--ink)">180px</div>
        </div>
        <div class="d-div" style="width:12px;display:flex;align-items:center;justify-content:center;background:var(--field);border-left:1px solid rgba(255,255,255,.08);border-right:1px solid rgba(255,255,255,.08);flex-shrink:0">
          <div class="d-bar" style="width:3px;height:36px;border-radius:99px;background:var(--accent)"></div>
        </div>
        <div class="d-right" style="flex:1;padding:16px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden">
          <div style="font-size:11px;font-weight:600;color:var(--muted);letter-spacing:.06em">画布</div>
          <div class="d-rw" style="font-family:var(--mono);font-size:18px;font-weight:600;color:var(--accent)">268px</div>
        </div>
      </div>`;
      const left = el.querySelector(".d-left"), lw = el.querySelector(".d-lw"), rw = el.querySelector(".d-rw"), bar = el.querySelector(".d-bar");
      return (T) => {
        const t = T % DUR4;
        const p = openHoldClose(t, 0.6, 1.25, 3.4, 1.25);
        const w = Math.round(lerp(144, 286, p));
        left.style.width = w + "px";
        lw.textContent = w + "px";
        rw.textContent = 448 - w + "px";
        const moving = t > 0.6 && t < 1.85 || t > 3.4 && t < 4.65;
        bar.style.height = moving ? "54px" : "32px";
        bar.style.background = moving ? "#3B9EFF" : "rgba(255,255,255,0.34)";
      };
    },
    // 8.1 Dieter Rams Physical Toggle (Interactive click)
    "8.1"(el) {
      el.innerHTML = `
      <div style="width:300px;height:186px;border-radius:26px;background:linear-gradient(180deg,#F5F4F0,#E6E5DF);border:1px solid rgba(13,13,15,.12);box-shadow:inset 0 2px 0 rgba(255,255,255,.8),0 22px 44px -22px rgba(0,0,0,.25);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px">
        <div style="display:flex;align-items:center;gap:10px">
          <div class="d-led" style="width:9px;height:9px;border-radius:99px;background:#9A9AA2;transition:background-color 140ms ease,box-shadow 140ms ease"></div>
          <span class="d-lbl" style="font-size:11px;font-weight:700;letter-spacing:.12em;color:#55555E">电源 · 关</span>
        </div>
        <div class="d-sw" data-interactive="true" style="width:136px;height:66px;padding:6px;border-radius:16px;background:#222328;box-shadow:inset 0 4px 10px rgba(0,0,0,.55);position:relative;cursor:pointer">
          <div class="d-rock" style="position:absolute;top:6px;bottom:6px;width:62px;border-radius:11px;background:linear-gradient(180deg,#FFFFFF,#E4E4E8);box-shadow:0 4px 8px rgba(0,0,0,.45),inset 0 1px 0 #FFF;display:flex;align-items:center;justify-content:center">
            <div style="width:2px;height:20px;border-radius:99px;background:rgba(13,13,15,.22)"></div>
          </div>
        </div>
      </div>`;
      const sw = el.querySelector(".d-sw"), rock = el.querySelector(".d-rock"), led = el.querySelector(".d-led"), lbl = el.querySelector(".d-lbl");
      let manual = null;
      let curPos = 0;
      sw.addEventListener("click", (e) => {
        e.stopPropagation();
        const now = performance.now();
        const nextTarget = (manual ? manual.target : curPos > 0.5 ? 1 : 0) === 1 ? 0 : 1;
        manual = { target: nextTarget, startVal: curPos, startMs: now, lastMs: now };
      });
      return (T, mode = "after") => {
        const now = performance.now();
        let on;
        if (manual && now - manual.lastMs < 4800) {
          const u = clamp((now - manual.startMs) / 260);
          on = lerp(manual.startVal, manual.target, mode === "before" ? u > 0.5 ? 1 : 0 : easeSpring(u));
        } else {
          manual = null;
          const t = T % DUR4;
          on = openHoldClose(t, 0.9, 0.34, 3.6, 0.34);
          if (mode === "before") on = on > 0.5 ? 1 : 0;
        }
        curPos = on;
        rock.style.left = lerp(6, 68, on).toFixed(1) + "px";
        const active = on > 0.55;
        led.style.background = active ? "var(--accent)" : "#8E8E98";
        led.style.boxShadow = active ? "0 0 12px rgba(16,185,129,0.85)" : "none";
        lbl.textContent = active ? "电源 · 开" : "电源 · 关";
      };
    },
    // 8.2 Nothing 17×17 Glyph LED Matrix
    "8.2"(el) {
      const cvs = document.createElement("canvas");
      cvs.width = 280;
      cvs.height = 280;
      cvs.style.cssText = "width:264px;height:264px;display:block;border-radius:999px;background:#111216;border:1px solid rgba(255,255,255,.12);box-shadow:inset 0 0 24px rgba(0,0,0,.85),0 20px 44px rgba(0,0,0,.55)";
      el.appendChild(cvs);
      const ctx = cvs.getContext("2d");
      const N = 17, cx = 140, cy = 140, step = 14;
      return (T) => {
        const t = T % DUR4;
        const ph = t / DUR4 * Math.PI * 2;
        ctx.clearRect(0, 0, 280, 280);
        for (let j = 0; j < N; j++) {
          for (let i = 0; i < N; i++) {
            const gx = i - 8, gy = j - 8;
            const r = Math.hypot(gx, gy);
            if (r > 8.15) continue;
            const wave = Math.sin(r * 0.95 - ph * 3) * 0.5 + 0.5;
            const pulse = Math.pow(wave, 2.2);
            const isAccent = i === 13 && j === 4;
            const x = cx + gx * step;
            const y = cy + gy * step;
            ctx.beginPath();
            ctx.arc(x, y, 4.1, 0, Math.PI * 2);
            if (isAccent) {
              ctx.fillStyle = "#D71921";
              ctx.shadowColor = "rgba(215,25,33,0.85)";
              ctx.shadowBlur = 10;
            } else {
              const alpha = 0.08 + pulse * 0.88;
              ctx.fillStyle = `rgba(244,244,246,${alpha.toFixed(2)})`;
              ctx.shadowColor = pulse > 0.6 ? "rgba(255,255,255,0.45)" : "transparent";
              ctx.shadowBlur = pulse > 0.6 ? 6 : 0;
            }
            ctx.fill();
          }
        }
        ctx.shadowBlur = 0;
      };
    },
    // 8.3 Mechanical Keycap Press Matrix (Interactive click)
    "8.3"(el) {
      const keys = ["\u2318", "\u21E7", "K"];
      el.innerHTML = `
      <div style="display:flex;flex-direction:column;align-items:center;gap:24px">
        <div class="d-toast" style="padding:7px 14px;border-radius:99px;background:#0D0D0F;color:#FAFAF8;font-size:12px;font-weight:600;opacity:0;transform:translateY(8px)">打开命令面板</div>
        <div style="display:flex;gap:14px">
          ${keys.map((k, i) => `
            <div data-interactive="true" class="d-key-${i}" style="width:76px;height:76px;border-radius:16px;background:#D6D5CE;padding-bottom:8px;box-shadow:0 12px 24px -10px rgba(0,0,0,.22);cursor:pointer;user-select:none">
              <div class="d-cap-${i}" style="width:100%;height:100%;border-radius:14px;background:linear-gradient(180deg,#FFFFFF,#F2F1EC);border:1px solid rgba(13,13,15,.12);display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:600;color:#0D0D0F;box-shadow:0 6px 0 #C4C3BC">
                ${k}
              </div>
            </div>`).join("")}
        </div>
      </div>`;
      const caps = keys.map((_, i) => el.querySelector(`.d-cap-${i}`));
      const keyEls = keys.map((_, i) => el.querySelector(`.d-key-${i}`));
      const toast = el.querySelector(".d-toast");
      const pressedAt = [-9999, -9999, -9999];
      let lastManual = -9999;
      keyEls.forEach((kEl, i) => {
        kEl.addEventListener("click", (e) => {
          e.stopPropagation();
          const now = performance.now();
          pressedAt[i] = now;
          lastManual = now;
        });
      });
      return (T) => {
        const now = performance.now();
        const isManual = now - lastManual < 3500;
        const t = T % DUR4;
        const times = [0.7, 1.05, 1.4];
        let anyHit = false;
        caps.forEach((cap, i) => {
          let down;
          if (isManual) {
            const dt = (now - pressedAt[i]) / 1e3;
            down = dt >= 0 && dt < 0.42 ? Math.sin(clamp(dt / 0.42) * Math.PI) : 0;
            if (down > 0.2) anyHit = true;
          } else {
            down = openHoldClose(t, times[i], 0.16, 3.6, 0.22);
          }
          const dy = down * 6;
          cap.style.transform = `translateY(${dy.toFixed(1)}px)`;
          cap.style.boxShadow = `0 ${(6 - dy).toFixed(1)}px 0 #C4C3BC`;
          cap.style.color = down > 0.5 ? "var(--accent)" : "#0D0D0F";
        });
        const done = isManual ? anyHit ? 1 : 0 : openHoldClose(t, 1.55, 0.35, 3.6, 0.35);
        toast.style.opacity = done;
        toast.style.transform = `translateY(${lerp(8, 0, done).toFixed(1)}px)`;
      };
    },
    // 8.4 Spring Detent Rotary Encoder
    "8.4"(el) {
      const ticks = Array.from({ length: 24 }, (_, i) => {
        const ang = -135 + i / 23 * 270;
        return `<div style="position:absolute;left:50%;top:50%;width:2px;height:8px;background:var(--line);transform:translate(-50%,-50%) rotate(${ang}deg) translateY(-88px)"></div>`;
      }).join("");
      el.innerHTML = `
      <div style="position:relative;width:240px;height:240px;display:flex;align-items:center;justify-content:center">
        ${ticks}
        <div class="d-knob" style="position:relative;width:136px;height:136px;border-radius:999px;background:radial-gradient(circle at 35% 30%,#343640,#17181E);border:1px solid rgba(255,255,255,.16);box-shadow:0 22px 44px rgba(0,0,0,.65),inset 0 2px 2px rgba(255,255,255,.18)">
          <div style="position:absolute;left:50%;top:16px;width:4px;height:22px;transform:translateX(-50%);border-radius:99px;background:var(--accent);box-shadow:0 0 10px rgba(59,158,255,.85)"></div>
        </div>
        <div class="d-db" style="position:absolute;bottom:6px;font-family:var(--mono);font-size:13px;font-weight:600;color:var(--ink)">-12 dB</div>
      </div>`;
      const knob = el.querySelector(".d-knob"), db = el.querySelector(".d-db");
      const steps = [-12, -9, -6, -3, 0, -6];
      return (T) => {
        const t = T % DUR4;
        const seg = DUR4 / steps.length;
        const idx = Math.floor(t / seg) % steps.length;
        const prev = steps[(idx + steps.length - 1) % steps.length];
        const curr = steps[idx];
        const local = clamp(t % seg / 0.36, 0, 1);
        const val = lerp(prev, curr, easeSpring(local));
        const deg = lerp(-120, 120, (val + 12) / 12);
        knob.style.transform = `rotate(${deg.toFixed(1)}deg)`;
        db.textContent = `${val > -0.2 ? "0" : Math.round(val)} dB`;
      };
    },
    // 8.5 Braun Analog Inertia Gauge
    "8.5"(el) {
      el.innerHTML = `
      <div style="width:360px;height:224px;border-radius:24px;background:#FFFFFF;border:1px solid rgba(13,13,15,.11);box-shadow:0 18px 40px -22px rgba(0,0,0,.16);display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative">
        <svg width="310" height="170" viewBox="0 0 310 170">
          <path d="M 38 148 A 118 118 0 0 1 272 148" fill="none" stroke="rgba(13,13,15,.12)" stroke-width="6" stroke-linecap="round"/>
          <path d="M 220 50 A 118 118 0 0 1 272 148" fill="none" stroke="#EF4444" stroke-width="6" stroke-linecap="round"/>
          <g class="d-needle" transform="translate(155,148) rotate(-68)">
            <line x1="0" y1="8" x2="0" y2="-104" stroke="#0D0D0F" stroke-width="3" stroke-linecap="round"/>
            <circle r="8" fill="#0D0D0F"/>
            <circle r="3" fill="#FAFAF8"/>
          </g>
        </svg>
        <div class="d-read" style="position:absolute;bottom:18px;font-family:var(--mono);font-size:13px;font-weight:700;color:#0D0D0F">0.0 VU</div>
      </div>`;
      const needle = el.querySelector(".d-needle"), read = el.querySelector(".d-read");
      return (T) => {
        const t = T % DUR4;
        const p = openHoldClose(t, 0.6, 0.85, 3.2, 0.95);
        const ring = t > 1.2 && t < 3 ? Math.sin((t - 1.2) * 18) * Math.exp(-(t - 1.2) * 3.4) * 9 : 0;
        const ang = lerp(-68, 52, p) + ring;
        needle.setAttribute("transform", `translate(155,148) rotate(${ang.toFixed(1)})`);
        const vu = lerp(-20, 3, (ang + 68) / 120);
        read.textContent = `${vu >= 0 ? "+" : ""}${vu.toFixed(1)} VU`;
      };
    },
    // 8.6 Biometric Aperture Lock Morph
    "8.6"(el) {
      el.innerHTML = `
      <div style="display:flex;flex-direction:column;align-items:center;gap:18px">
        <div style="position:relative;width:152px;height:152px;display:flex;align-items:center;justify-content:center">
          <svg width="152" height="152" viewBox="0 0 152 152">
            <circle cx="76" cy="76" r="64" fill="none" stroke="var(--line)" stroke-width="3"/>
            <circle class="d-ring" cx="76" cy="76" r="64" fill="none" stroke="var(--accent)" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="402" stroke-dashoffset="402" transform="rotate(-90 76 76)"/>
            <g class="d-iris" transform="translate(76,76)">
              ${[0, 60, 120, 180, 240, 300].map((a) => `<path class="d-bl" data-a="${a}" d="M 0 -10 L 34 -34 L 40 -6 Z" fill="var(--ink)" transform="rotate(${a})"/>`).join("")}
            </g>
            <path class="d-chk" d="M 52 78 L 69 95 L 102 60" fill="none" stroke="var(--accent)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="90" stroke-dashoffset="90"/>
          </svg>
        </div>
        <div class="d-st" style="font-size:12px;font-weight:600;letter-spacing:.08em;color:#8E8E98">身份验证中</div>
      </div>`;
      const ring = el.querySelector(".d-ring"), iris = el.querySelector(".d-iris"), blades = [...el.querySelectorAll(".d-bl")];
      const chk = el.querySelector(".d-chk"), st = el.querySelector(".d-st");
      return (T) => {
        const t = T % DUR4;
        const scan = openHoldClose(t, 0.4, 1.5, 4.3, 0.9);
        const ok = openHoldClose(t, 2.1, 0.55, 4.1, 0.45);
        ring.setAttribute("stroke-dashoffset", (402 * (1 - scan)).toFixed(1));
        ring.setAttribute("stroke", ok > 0.4 ? "var(--accent)" : "var(--accent)");
        iris.style.opacity = clamp(1 - ok / 0.35);
        blades.forEach((b) => {
          const a = Number(b.dataset.a);
          const spread = lerp(0, 16, scan);
          b.setAttribute("transform", `rotate(${(a + scan * 42).toFixed(1)}) translate(${spread.toFixed(1)},0)`);
        });
        const chkP = clamp((ok - 0.42) / 0.58);
        chk.setAttribute("stroke-dashoffset", (90 * (1 - chkP)).toFixed(1));
        st.textContent = ok > 0.5 ? "验证通过" : "身份验证中";
        st.style.color = ok > 0.5 ? "var(--accent)" : "#8E8E98";
      };
    }
  };

  // continuity-craft-original/src/demos/engine-9.js
  var DUR5 = 6;
  function createGLProgram2(gl, vsSrc, fsSrc) {
    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) return null;
      return s;
    };
    const vs = compile(gl.VERTEX_SHADER, vsSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return null;
    const p = gl.createProgram();
    gl.attachShader(p, vs);
    gl.attachShader(p, fs);
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
    return p;
  }
  var QUAD_VS2 = `#version 300 es
layout(location=0) in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;
  const rgb = hex => hex.slice(1).match(/../g).map(ch => (parseInt(ch,16)/255).toFixed(5)).join(", ")
  var VOICE_ORB_FS = `#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 fragColor;
uniform vec2 u_res;
uniform float u_t;
uniform float u_energy;
uniform vec2 u_pull;
uniform float u_flat;

float fbmClouds(vec2 p, float t) {
  float v = 0.0;
  v += 0.48 * sin(p.x * 4.4 + t * 1.65 + cos(p.y * 3.8 - t * 1.15));
  v += 0.30 * cos(p.y * 6.2 - t * 2.10 + sin(p.x * 5.4 + t * 1.35));
  v += 0.22 * sin((p.x - p.y) * 8.2 + t * 2.75);
  return v * 0.5 + 0.5;
}

void main() {
  vec2 uv = (v_uv - 0.5) * vec2(u_res.x / u_res.y, 1.0);
  vec3 bg = vec3(${rgb(palette.haze)});

  // Subtle ambient ground glow behind orb
  vec2 c = u_pull * 0.085;
  float r = 0.335 + 0.022 * u_energy;
  float dist = length(uv - c);

  if (u_flat > 0.5) {
    // Naive Default AI: flat dead stepped circle with zero fluid cloud or glow
    float rFlat = 0.31 + (u_energy > 0.55 ? 0.035 : 0.0);
    float aa = smoothstep(0.006, -0.006, length(uv) - rFlat);
    vec3 flatBlue = vec3(0.24, 0.52, 0.96);
    fragColor = vec4(mix(bg, flatBlue, aa), 1.0);
    return;
  }

  // Organic wobble along rim driven by voice energy
  float ang = atan(uv.y - c.y, uv.x - c.x);
  float wobble = (sin(ang * 3.0 + u_t * 2.8) * 0.008 + cos(ang * 5.0 - u_t * 2.1) * 0.005) * (0.4 + u_energy);
  float d = dist - (r + wobble);

  // Soft outer cerulean halo
  float halo = exp(-max(0.0, d) * 8.5) * (0.20 + 0.12 * u_energy);
  vec3 outCol = mix(bg, vec3(0.28, 0.62, 1.0), halo);

  if (d < 0.012) {
    vec2 local = (uv - c) / max(0.001, r);
    float z = sqrt(max(0.0, 1.0 - dot(local, local)));
    vec2 warped = local * (1.15 - 0.22 * z) + vec2(sin(u_t * 0.8), cos(u_t * 0.7)) * 0.14;

    float c1 = fbmClouds(warped * 1.25, u_t * (1.0 + 0.55 * u_energy));
    float c2 = fbmClouds(warped * 1.9 + vec2(1.4, -0.9), -u_t * 0.85);
    float cloud = smoothstep(0.18, 0.88, c1 * 0.64 + c2 * 0.36);

    vec3 deepIndigo = vec3(0.11, 0.31, 0.86);
    vec3 skyBlue    = vec3(0.22, 0.62, 1.00);
    vec3 cloudMist  = vec3(0.86, 0.95, 1.00);

    vec3 orb = mix(deepIndigo, skyBlue, smoothstep(-0.6, 0.7, local.y + 0.15));
    orb = mix(orb, cloudMist, cloud * (0.68 + 0.24 * u_energy));

    // Top-left studio glass specular highlight + Fresnel rim
    float spec = pow(max(0.0, dot(normalize(vec3(local, z)), normalize(vec3(-0.42, 0.52, 0.74)))), 14.0);
    float rim = pow(1.0 - z, 2.8);
    orb += vec3(0.95, 0.98, 1.0) * spec * 0.42;
    orb = mix(orb, vec3(0.72, 0.88, 1.0), rim * 0.38);

    float aa = smoothstep(0.008, -0.008, d);
    outCol = mix(outCol, orb, aa);
  }

  fragColor = vec4(outCol, 1.0);
}`;
  var DEMOS_9 = {
    // 9.1 OpenAI Voice Fluid Orb (WebGL2 GLSL ES 3.00)
    "9.1"(el) {
      el.innerHTML = `
      <div style="position:relative;width:560px;height:350px;display:flex;align-items:center;justify-content:center;background:var(--haze)">
        <canvas class="d-orb-cvs" width="560" height="350" style="width:560px;height:350px;display:block"></canvas>
        <div class="d-orb-cap" style="position:absolute;bottom:24px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:8px;padding:5px 14px;border-radius:999px;background:var(--surface);border:0;font-size:12px;font-weight:500;color:var(--ink);box-shadow:0 8px 20px -12px rgba(0,0,0,0.16)">
          <span class="d-orb-dot" style="width:7px;height:7px;border-radius:99px;background:#2563EB"></span>
          <span class="d-orb-lbl">正在聆听</span>
        </div>
      </div>`;
      const cvs = el.querySelector(".d-orb-cvs");
      const lbl = el.querySelector(".d-orb-lbl");
      const gl = cvs.getContext("webgl2", { antialias: true, alpha: false, premultipliedAlpha: false });
      const ptr = attachStagePointer(el);
      if (!gl) {
        const ctx = cvs.getContext("2d");
        return {
          tick(T, mode = "after") {
            ctx.fillStyle = palette.haze;
            ctx.fillRect(0, 0, STAGE_W, STAGE_H);
            const e = 0.5 + 0.5 * Math.sin(T * 3.2);
            const r = mode === "before" ? e > 0.5 ? 105 : 95 : 98 + e * 12;
            const g = ctx.createRadialGradient(260, 145, 16, 280, 175, r);
            g.addColorStop(0, "#D8F1FF");
            g.addColorStop(0.55, palette.accent);
            g.addColorStop(1, palette.accent);
            ctx.fillStyle = mode === "before" ? "#3B82F6" : g;
            ctx.beginPath();
            ctx.arc(280, 168, r, 0, Math.PI * 2);
            ctx.fill();
          },
          destroy() {
            ptr.destroy();
          }
        };
      }
      const prog = createGLProgram2(gl, QUAD_VS2, VOICE_ORB_FS);
      const vbo = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      const uRes = gl.getUniformLocation(prog, "u_res");
      const uT = gl.getUniformLocation(prog, "u_t");
      const uEnergy = gl.getUniformLocation(prog, "u_energy");
      const uPull = gl.getUniformLocation(prog, "u_pull");
      const uFlat = gl.getUniformLocation(prog, "u_flat");
      return {
        tick(T, mode = "after") {
          ptr.update();
          const t = T % DUR5;
          const speechEnv = clamp(
            0.35 + 0.35 * Math.sin(t * 3.14) + 0.22 * Math.sin(t * 7.3) + 0.12 * Math.cos(t * 11.2),
            0.08,
            1
          );
          const px = ptr.active ? ptr.nx : Math.sin(t * 1.05) * 0.22;
          const py = ptr.active ? -ptr.ny : Math.cos(t * 0.9) * 0.16;
          gl.viewport(0, 0, STAGE_W, STAGE_H);
          gl.useProgram(prog);
          gl.uniform2f(uRes, STAGE_W, STAGE_H);
          gl.uniform1f(uT, T);
          gl.uniform1f(uEnergy, speechEnv);
          gl.uniform2f(uPull, px, py);
          gl.uniform1f(uFlat, mode === "before" ? 1 : 0);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
          lbl.textContent = mode === "before" ? "基础模式" : speechEnv > 0.62 ? "正在回答" : "正在聆听";
        },
        destroy() {
          ptr.destroy();
          gl.deleteBuffer(vbo);
          gl.deleteProgram(prog);
          gl.getExtension("WEBGL_lose_context")?.loseContext();
        }
      };
    },
    // 9.2 Thinking Trace Seamless Fold (Warm Editorial Cream × Electric Indigo)
    "9.2"(el) {
      el.innerHTML = `
      <div style="width:560px;height:350px;background:var(--scene);display:flex;align-items:center;justify-content:center">
      <div style="width:452px;padding:18px 20px;border-radius:var(--panel);background:var(--surface);box-shadow:var(--lift);display:flex;flex-direction:column;gap:12px">
        <div class="d-th-hdr" style="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;border-radius:var(--radius);background:var(--field);border:0">
          <div style="display:flex;align-items:center;gap:8px;position:relative;overflow:hidden">
            <span class="d-th-dot" style="width:8px;height:8px;border-radius:99px;background:var(--accent)"></span>
            <span class="d-th-title" style="font-size:12.5px;font-weight:600;color:var(--ink)">思考 2.4 秒</span>
            <span class="d-th-shimmer" style="position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgba(255,255,255,0.82),transparent);transform:translateX(-120%)"></span>
          </div>
          <span class="d-th-chev" style="font-size:12px;color:var(--muted);transition:none;display:inline-block">\u25BE</span>
        </div>

        <div class="d-th-body" style="overflow:hidden;border-left:2px solid rgba(79,70,229,0.22);margin-left:14px;padding-left:14px;display:flex;flex-direction:column;gap:7px">
          <div class="d-step" style="font-size:12px;color:var(--muted)">1. 记录元素在展开前后的位置</div>
          <div class="d-step" style="font-size:12px;color:var(--muted)">2. 计算位移与透明度</div>
          <div class="d-step" style="font-size:12px;color:var(--muted)">3. 检查快速切换时的回弹</div>
        </div>

        <div class="d-ans" style="padding:2px 4px;display:flex;flex-direction:column;gap:5px">
          <div style="font-size:13.5px;font-weight:600;color:var(--ink)">动效方案已生成</div>
          <div style="font-size:12.5px;line-height:1.5;color:var(--muted)">折叠过程持续 460 毫秒，内容会顺着原来的位置平滑收起。</div>
        </div>
      </div></div>`;
      const title = el.querySelector(".d-th-title");
      const shimmer = el.querySelector(".d-th-shimmer");
      const chev = el.querySelector(".d-th-chev");
      const body = el.querySelector(".d-th-body");
      const steps = [...el.querySelectorAll(".d-step")];
      const ans = el.querySelector(".d-ans");
      const dot = el.querySelector(".d-th-dot");
      return (T, mode = "after") => {
        const t = T % DUR5;
        let openP;
        if (t < 0.45) openP = easeApple(t / 0.45);
        else if (t < 2.85) openP = 1;
        else if (t < 3.45) openP = 1 - easeApple((t - 2.85) / 0.6);
        else if (t < 5.35) openP = 0;
        else openP = easeApple((t - 5.35) / 0.65);
        const isThinking = t < 3;
        const elapsed = Math.min(2.4, t * 0.85).toFixed(1);
        title.textContent = isThinking ? `正在思考 · ${elapsed}s` : "已思考 2.4 秒 · 3 步";
        dot.style.background = isThinking ? "#4F46E5" : "#10B981";
        const shimX = isThinking ? t * 1.4 % 1 * 240 - 110 : -140;
        shimmer.style.transform = `translateX(${shimX.toFixed(1)}%)`;
        shimmer.style.opacity = isThinking && mode !== "before" ? "1" : "0";
        body.style.height = (openP * 76).toFixed(1) + "px";
        body.style.opacity = clamp(openP * 1.25 - 0.1, 0, 1).toFixed(3);
        body.style.marginTop = (openP * -2).toFixed(1) + "px";
        chev.style.transform = `rotate(${((1 - openP) * -90).toFixed(1)}deg)`;
        steps.forEach((s, i) => {
          const sp = clamp((t - (0.35 + i * 0.55)) / 0.4, 0, 1);
          const e = mode === "before" ? sp > 0.5 ? 1 : 0 : easeApple(sp);
          s.style.opacity = e.toFixed(3);
          s.style.transform = `translateY(${((1 - e) * 6).toFixed(1)}px)`;
        });
        const ansP = clamp((t - 2.95) / 0.48, 0, 1);
        const ae = mode === "before" ? ansP > 0.2 ? 1 : 0 : easeApple(ansP);
        ans.style.opacity = (0.2 + ae * 0.8).toFixed(3);
        ans.style.transform = `translateY(${((1 - ae) * 8).toFixed(1)}px)`;
      };
    },
    // 9.3 Artifact Canvas FLIP Split (Deep Midnight Navy × Vermilion-Sky Artifact)
    "9.3"(el) {
      el.innerHTML = `
      <div style="width:560px;height:350px;background:var(--scene);display:flex;align-items:center;justify-content:center">
      <div style="position:relative;width:512px;height:296px;border-radius:var(--panel);background:var(--surface);box-shadow:var(--lift);overflow:hidden">
        <!-- Left Chat Pane -->
        <div class="d-chat" style="position:absolute;top:0;left:0;bottom:0;padding:18px 18px;display:flex;flex-direction:column;gap:10px;border-right:1px solid transparent">
          <div style="font-size:11px;font-weight:600;color:var(--muted);letter-spacing:0.02em">折光助手</div>
          <div style="padding:9px 12px;border-radius:var(--radius);background:var(--field);font-size:12px;color:var(--ink);line-height:1.45">
            已生成可交互的套餐价格卡片。
          </div>
          <div class="d-ghost-slot" style="height:88px;border-radius:var(--radius);border:0;background:var(--soft);display:flex;align-items:center;justify-content:center;font-size:11px;color:var(--accent);opacity:0">
            打开画布 \u2192
          </div>
        </div>

        <!-- Shared-Element Artifact Card -> Full Right Split Canvas -->
        <div class="d-art" style="position:absolute;border-radius:14px;background:var(--surface);border:0;box-shadow:var(--lift);overflow:hidden;display:flex;flex-direction:column">
          <div style="height:32px;padding:0 12px;border-bottom:1px solid rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:space-between;background:var(--field)">
            <span style="display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:600;color:var(--ink)">
              <span style="width:7px;height:7px;border-radius:99px;background:#818CF8"></span>
              PricingCard.tsx
            </span>
            <span class="d-art-tabs" style="font-family:var(--mono);font-size:10px;color:var(--muted)">预览 · 代码</span>
          </div>
          <div style="flex:1;padding:12px 14px;display:flex;flex-direction:column;justify-content:space-between;gap:8px">
            <div style="height:48px;border-radius:10px;background:var(--soft);display:flex;align-items:center;padding:0 12px;color:var(--ink);font-size:12px;font-weight:600">
              专业版 \xB7 每月 20 美元
            </div>
            <div class="d-art-extra" style="display:flex;flex-direction:column;gap:6px;opacity:0">
              <div style="height:8px;width:78%;border-radius:99px;background:var(--field)"></div>
              <div style="height:8px;width:54%;border-radius:99px;background:var(--field)"></div>
              <div style="margin-top:8px;padding:7px 10px;border-radius:8px;background:rgba(129,140,248,0.16);border:0;font-family:var(--mono);font-size:10.5px;color:var(--ink)">
                export function CanvasPreview() \u2713
              </div>
            </div>
          </div>
        </div>
      </div></div>`;
      const chat = el.querySelector(".d-chat");
      const ghost = el.querySelector(".d-ghost-slot");
      const art = el.querySelector(".d-art");
      const extra = el.querySelector(".d-art-extra");
      const tabs = el.querySelector(".d-art-tabs");
      return (T) => {
        const t = T % DUR5;
        const p = openHoldClose(t, 0.85, 0.8, 3.7, 0.72);
        chat.style.width = lerp(512, 206, p).toFixed(1) + "px";
        chat.style.borderRightColor = `rgba(13,13,15,${(p * 0.08).toFixed(3)})`;
        ghost.style.opacity = smoothstep(0.25, 0.75, p).toFixed(3);
        art.style.left = lerp(18, 220, p).toFixed(1) + "px";
        art.style.top = lerp(110, 14, p).toFixed(1) + "px";
        art.style.width = lerp(248, 278, p).toFixed(1) + "px";
        art.style.height = lerp(102, 268, p).toFixed(1) + "px";
        art.style.borderRadius = lerp(14, 16, p).toFixed(1) + "px";
        const det = smoothstep(0.42, 0.92, p);
        extra.style.opacity = det.toFixed(3);
        extra.style.transform = `translateY(${((1 - det) * 10).toFixed(1)}px)`;
        tabs.style.opacity = det.toFixed(3);
      };
    },
    // 9.4 Cursor Inline Diff Stream (Interactive: click Accept)
    "9.4"(el) {
      el.innerHTML = `
      <div style="width:492px;border-radius:18px;background:#111218;border:0;box-shadow:var(--lift);overflow:hidden;font-family:var(--mono);font-size:11.8px;line-height:1.7">
        <div style="height:34px;padding:0 14px;border-bottom:1px solid rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:space-between;background:rgba(255,255,255,0.025)">
          <span style="color:#E4E4E7;font-size:11.5px;font-weight:600">motion-engine.ts</span>
          <button class="d-accept-btn" data-interactive="true" type="button" style="height:22px;padding:0 10px;border-radius:999px;border:0;background:rgba(16,185,129,.18);color:#6EE7B7;font-family:inherit;font-size:10.5px;font-weight:600;cursor:pointer">
            采纳 \u2318\u23CE
          </button>
        </div>
        <div style="padding:12px 0">
          <div style="padding:1px 16px;color:var(--muted)"> 12   export function settleCard(el: HTMLElement) {</div>
          <div class="d-del" style="padding:1px 16px;background:rgba(239,68,68,0.15);color:#FCA5A5;border-left:2px solid #EF4444;overflow:hidden"> 13 -   el.style.transition = 'all 0.3s linear';</div>
          <div class="d-add1" style="padding:1px 16px;background:rgba(16,185,129,.18);color:#6EE7B7;border-left:2px solid #10B981"> 13 +   const dx = from.left - to.left;</div>
          <div class="d-add2" style="padding:1px 16px;background:rgba(16,185,129,.18);color:#6EE7B7;border-left:2px solid #10B981"> 14 +   el.animate([{ transform: \`translateX(\${dx}px)\` },</div>
          <div class="d-add3" style="padding:1px 16px;background:rgba(16,185,129,.18);color:#6EE7B7;border-left:2px solid #10B981"> 15 +     { transform: 'none' }], { easing: EASE_APPLE });</div>
          <div style="padding:1px 16px;color:var(--muted)"> 16   }</div>
        </div>
      </div>`;
      const del = el.querySelector(".d-del");
      const adds = [el.querySelector(".d-add1"), el.querySelector(".d-add2"), el.querySelector(".d-add3")];
      const btn = el.querySelector(".d-accept-btn");
      let manualAccepted = false;
      let manualAt = 0;
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        manualAccepted = !manualAccepted;
        manualAt = performance.now();
      });
      return (T, mode = "after") => {
        const t = T % DUR5;
        const autoAccept = openHoldClose(t, 2.8, 0.55, 5.1, 0.45);
        const acceptP = manualAccepted ? Math.min(1, (performance.now() - manualAt) / 380) : autoAccept;
        adds.forEach((line, i) => {
          const s = clamp((t - (0.35 + i * 0.38)) / 0.52, 0, 1);
          const sweep = mode === "before" ? s > 0.2 ? 1 : 0 : easeApple(s);
          line.style.clipPath = `inset(0 ${((1 - sweep) * 100).toFixed(1)}% 0 0)`;
          const bgA = lerp(0.16, 0, acceptP);
          const borderA = lerp(1, 0, acceptP);
          line.style.background = `rgba(16,185,129,${bgA.toFixed(3)})`;
          line.style.borderLeftColor = `rgba(16,185,129,${borderA.toFixed(3)})`;
          line.style.color = acceptP > 0.5 ? "#E4E4E7" : "#6EE7B7";
        });
        del.style.maxHeight = lerp(24, 0, acceptP).toFixed(1) + "px";
        del.style.opacity = clamp(1 - acceptP * 1.45, 0, 1).toFixed(3);
        del.style.paddingTop = lerp(1, 0, acceptP).toFixed(1) + "px";
        del.style.paddingBottom = lerp(1, 0, acceptP).toFixed(1) + "px";
        btn.textContent = acceptP > 0.5 ? "已应用 ✓" : "采纳 \u2318\u23CE";
        btn.style.background = acceptP > 0.5 ? "rgba(16,185,129,0.28)" : "rgba(16,185,129,0.14)";
      };
    },
    // 9.5 Multi-Agent Swarm Topology
    "9.5"(el) {
      const uid = "sw-" + Math.random().toString(36).slice(2, 7);
      const workers = [
        { name: "调研", y: 66, col: "#38BDF8" },
        { name: "设计", y: 150, col: "#A78BFA" },
        { name: "检查", y: 234, col: "#34D399" }
      ];
      const R = 13;
      const C = (2 * Math.PI * R).toFixed(1);
      el.innerHTML = `
      <div style="position:relative;width:524px;height:300px">
        <svg width="524" height="300" viewBox="0 0 524 300" style="position:absolute;inset:0;overflow:visible">
          <defs>
            <linearGradient id="${uid}-in" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#818CF8"/>
              <stop offset="100%" stop-color="#38BDF8"/>
            </linearGradient>
            <linearGradient id="${uid}-out" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#A78BFA"/>
              <stop offset="100%" stop-color="#34D399"/>
            </linearGradient>
          </defs>
          ${workers.map((w, i) => `
            <path d="M 118 150 C 168 150, 168 ${w.y}, 212 ${w.y}" fill="none" stroke="var(--line)" stroke-width="2"/>
            <path d="M 322 ${w.y} C 368 ${w.y}, 368 150, 412 150" fill="none" stroke="var(--line)" stroke-width="2"/>
            <circle class="d-pkt-in-${i}" r="4" fill="${w.col}"/>
            <circle class="d-pkt-out-${i}" r="4" fill="#34D399"/>
          `).join("")}
        </svg>

        <!-- Coordinator Node -->
        <div style="position:absolute;left:16px;top:120px;width:104px;height:60px;border-radius:16px;background:var(--surface);border:0;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:var(--lift)">
          <div style="font-size:9.5px;font-family:var(--mono);color:var(--accent)">调度</div>
          <div style="font-size:12.5px;font-weight:600;color:var(--ink)">规划</div>
        </div>

        <!-- 3 Parallel Specialist Workers -->
        ${workers.map((w, i) => `
          <div style="position:absolute;left:212px;top:${w.y - 26}px;width:112px;height:52px;border-radius:14px;background:var(--surface);border:0;padding:0 10px;display:flex;align-items:center;gap:9px">
            <svg width="32" height="32" viewBox="0 0 32 32" style="flex-shrink:0;transform:rotate(-90deg)">
              <circle cx="16" cy="16" r="${R}" fill="none" stroke="var(--line)" stroke-width="2.5"/>
              <circle class="d-ring-${i}" cx="16" cy="16" r="${R}" fill="none" stroke="${w.col}" stroke-width="2.5" stroke-dasharray="${C}" stroke-dashoffset="${C}" stroke-linecap="round"/>
            </svg>
            <div>
              <div style="font-size:11.5px;font-weight:600;color:var(--ink)">${w.name}</div>
              <div class="d-wstat-${i}" style="font-size:9.5px;font-family:var(--mono);color:var(--muted)">等待</div>
            </div>
          </div>
        `).join("")}

        <!-- Shipped Output Node -->
        <div class="d-ship" style="position:absolute;left:412px;top:120px;width:98px;height:60px;border-radius:16px;background:var(--surface);border:0;display:flex;flex-direction:column;align-items:center;justify-content:center">
          <div style="font-size:9.5px;font-family:var(--mono);color:var(--accent)">输出</div>
          <div class="d-ship-lbl" style="font-size:12.5px;font-weight:600;color:var(--ink)">等待</div>
        </div>
      </div>`;
      const cubicPt = (u, x0, y0, cx1, cy1, cx2, cy2, x1, y1) => {
        const m = 1 - u;
        return [
          m * m * m * x0 + 3 * m * m * u * cx1 + 3 * m * u * u * cx2 + u * u * u * x1,
          m * m * m * y0 + 3 * m * m * u * cy1 + 3 * m * u * u * cy2 + u * u * u * y1
        ];
      };
      const ship = el.querySelector(".d-ship");
      const shipLbl = el.querySelector(".d-ship-lbl");
      const circum = Number(C);
      return (T, mode = "after") => {
        const t = T % DUR5;
        workers.forEach((w, i) => {
          const pktIn = el.querySelector(`.d-pkt-in-${i}`);
          const pktOut = el.querySelector(`.d-pkt-out-${i}`);
          const ring = el.querySelector(`.d-ring-${i}`);
          const stat = el.querySelector(`.d-wstat-${i}`);
          const uIn = clamp((t - (0.2 + i * 0.16)) / 0.85, 0, 1);
          const [ix, iy] = cubicPt(mode === "before" ? uIn > 0.5 ? 1 : 0 : easeApple(uIn), 118, 150, 168, 150, 168, w.y, 212, w.y);
          pktIn.setAttribute("cx", ix);
          pktIn.setAttribute("cy", iy);
          pktIn.setAttribute("opacity", uIn > 0 && uIn < 1 ? Math.sin(uIn * Math.PI).toFixed(2) : "0");
          const prog = clamp((t - (1.05 + i * 0.18)) / 1.55, 0, 1);
          const pe = mode === "before" ? prog > 0.5 ? 1 : 0 : easeApple(prog);
          ring.style.strokeDashoffset = (circum * (1 - pe)).toFixed(1);
          stat.textContent = prog <= 0 ? "等待" : prog < 1 ? `${Math.round(pe * 100)}%` : "完成 ✓";
          stat.style.color = prog >= 1 ? palette.accent : palette.muted;
          const uOut = clamp((t - (2.8 + i * 0.14)) / 0.9, 0, 1);
          const [ox, oy] = cubicPt(mode === "before" ? uOut > 0.5 ? 1 : 0 : easeApple(uOut), 322, w.y, 368, w.y, 368, 150, 412, 150);
          pktOut.setAttribute("cx", ox);
          pktOut.setAttribute("cy", oy);
          pktOut.setAttribute("opacity", uOut > 0 && uOut < 1 ? Math.sin(uOut * Math.PI).toFixed(2) : "0");
        });
        const done = t >= 3.85 && t < 5.75;
        ship.style.borderColor = done ? "rgba(52,211,153,0.72)" : "rgba(255,255,255,0.14)";
        ship.style.boxShadow = done ? "0 0 28px -8px rgba(52,211,153,0.55)" : "none";
        shipLbl.textContent = done ? "完成 ✓" : t > 1.2 ? "处理中…" : "等待";
      };
    },
    // 9.6 Generative UI Tool-Call Morph (Sunlit Mediterranean Sky × Apricot in OKLCH)
    "9.6"(el) {
      el.innerHTML = `
      <div style="width:560px;height:350px;background:var(--scene);display:flex;align-items:center;justify-content:center">
      <div class="d-gen-box" style="position:relative;overflow:hidden;background:var(--surface);backdrop-filter:blur(16px);box-shadow:var(--lift)">
        <!-- Compact Tool-Call Pill -->
        <div class="d-tool-pill" style="position:absolute;inset:0;padding:0 16px;display:flex;align-items:center;gap:9px;font-family:var(--mono);font-size:12px;color:var(--accent);font-weight:600;white-space:nowrap">
          <span style="width:8px;height:8px;border-radius:99px;background:var(--accent)"></span>
          <span>get_weather("Tokyo")</span>
        </div>

        <!-- Expanded Generative UI Live Widget -->
        <div class="d-gen-widget" style="position:absolute;inset:0;padding:18px 20px;display:flex;flex-direction:column;justify-content:space-between;background:linear-gradient(145deg in oklch,#FFFFFF 0%,#EFF6FF 62%,#FFF7ED 100%)">
          <div style="display:flex;justify-content:space-between;align-items:flex-start">
            <div>
              <div style="font-size:11px;font-family:var(--mono);color:var(--accent);font-weight:600">东京 · 实时天气</div>
              <div style="font-size:34px;font-weight:600;letter-spacing:-0.04em;color:var(--ink);line-height:1.1;margin-top:2px">21\xB0C</div>
            </div>
            <div style="width:42px;height:42px;border-radius:999px;background:radial-gradient(circle at 34% 32%,#FDE047,#F97316 72%);box-shadow:var(--lift)"></div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">
            ${[["14:00", "21\xB0"], ["16:00", "20\xB0"], ["18:00", "18\xB0"], ["20:00", "16\xB0"]].map(([hr, tp]) => `
              <div style="padding:7px 8px;border-radius:10px;background:var(--field);box-shadow:var(--lift);text-align:center">
                <div style="font-size:10px;color:var(--muted);font-family:var(--mono)">${hr}</div>
                <div style="font-size:13px;font-weight:600;color:var(--ink);margin-top:2px">${tp}</div>
              </div>
            `).join("")}
          </div>
        </div>
      </div></div>`;
      const box = el.querySelector(".d-gen-box");
      const pill = el.querySelector(".d-tool-pill");
      const widget = el.querySelector(".d-gen-widget");
      return (T, mode = "after") => {
        const t = T % DUR5;
        let p = 0;
        if (t >= 0.85 && t < 1.65) p = mode === "before" ? 1 : easeSpring((t - 0.85) / 0.8);
        else if (t >= 1.65 && t < 3.75) p = 1;
        else if (t >= 3.75 && t < 4.5) p = mode === "before" ? 0 : 1 - easeApple((t - 3.75) / 0.75);
        const pc = clamp(p, 0, 1.12);
        box.style.width = lerp(228, 396, pc).toFixed(1) + "px";
        box.style.height = lerp(44, 184, pc).toFixed(1) + "px";
        box.style.borderRadius = lerp(999, 22, clamp(p, 0, 1)).toFixed(1) + "px";
        pill.style.opacity = clamp(1 - p * 3.2, 0, 1).toFixed(3);
        const wOp = smoothstep(0.42, 0.9, p);
        widget.style.opacity = wOp.toFixed(3);
        widget.style.transform = `translateY(${((1 - wOp) * 10).toFixed(1)}px)`;
      };
    }
  };

  // continuity-craft-original/src/demos/registry.js
  var DEMO_MAP = {
    ...DEMOS_1_2,
    ...DEMOS_3_4,
    ...DEMOS_5_6,
    ...DEMOS_7_8,
    ...DEMOS_9
  };
  var LOOP_DURATION = 6;
  function quantizeBeforeTime(T) {
    const cycle = (T % LOOP_DURATION + LOOP_DURATION) % LOOP_DURATION;
    return cycle < 2.2 ? 0.05 : cycle < 4.4 ? 2.35 : 0.05;
  }
  var CONTINUOUS_BEFORE_IDS = /* @__PURE__ */ new Set(["5.1", "5.2", "3.6", "3.2", "9.1"]);

  return {
    demos: DEMO_MAP, hints: INTERACTIVE_HINTS, duration: LOOP_DURATION,
    time: (id,t,mode)=>mode==='before'&&!CONTINUOUS_BEFORE_IDS.has(id)?quantizeBeforeTime(t):t
  }
}

// Standalone Canvas 2D studies. Coordinates are in a 480 x 256 scene.
const particleDemo = (() => {
  const W = 480,
    H = 256,
    { sin, cos, sqrt, abs, PI, pow, floor, min, max, hypot } = Math,
    TAU = 2 * PI
  const marks = {},
    durations = [0, 32, 12, 10, 16, 18, 5, 1.55, 0.65, 1.55, 1.45]
  const sample = [0, 0.12, 0.18, 0.26, 0.33, 0.3, 0.26, 0.32, 0.42, 0.8, 0.35]
  let seed = 813
  const rand = () => (seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296
  const seeds = Array.from({ length: 2700 }, () => [rand(), rand(), rand(), rand(), rand()])
  const norm = (x) => max(0, min(1, x)),
    smooth = (x) => norm(x) ** 2 * (3 - 2 * norm(x))
  function pixels(n) {
    if (marks[n]) return marks[n]
    const d = document.createElement('canvas')
    d.width = W
    d.height = H
    const g = d.getContext('2d', { willReadFrequently: true })
    if (n === 9) {
      g.fillStyle = '#fff'
      g.font = '900 106px system-ui'
      g.textAlign = 'center'
      g.textBaseline = 'middle'
      g.fillText('折 光', 240, 136)
    } else {
      g.beginPath()
      g.arc(251, 128, 110, 0, TAU)
      g.clip()
      g.fillStyle = '#ffdf9d'
      g.fillRect(0, 0, W, H)
      g.beginPath()
      g.fillStyle = '#f9684a'
      g.arc(272, 83, 42, 0, TAU)
      g.fill()
      for (const [y, h, c] of [
        [126, 78, '#f0a25e'],
        [140, 100, '#4e9185'],
        [160, 36, '#174f5b'],
        [191, 65, '#092b46'],
      ]) {
        g.fillStyle = c
        g.beginPath()
        g.moveTo(100, y)
        g.bezierCurveTo(190, y + h, 300, y - h, 372, y)
        g.lineTo(372, 256)
        g.lineTo(100, 256)
        g.fill()
      }
    }
    const image = g.getImageData(0, 0, W, H).data,
      arr = []
    const step = n === 9 ? 3 : 5
    for (let y = 5; y < H; y += step)
      for (let x = 5; x < W; x += step) {
        const pos = 4 * (y * W + x)
        if (image[pos + 3] > 115)
          arr.push([x, y, 'rgb(' + image.slice(pos, pos + 3).join(',') + ')'])
      }
    return (marks[n] = arr)
  }
  const flight = (q) => [235 + 151 * sin(q * TAU), 121 - 64 * sin(2 * q * TAU + 0.3)]
  function paint(canvas, n, t, low = false, cursor = null, track = [], palette = sceneColors(), amount = 1) {
    const g = canvas.getContext('2d')
    if (!g) return
    const a = t * TAU,
      inc = low ? 2 : 1
    const box = (x, y, w, h, c, alpha = 1) => {
      g.globalAlpha = norm(alpha)
      g.fillStyle = c
      g.fillRect(x, y, w, h)
    }
    const dot = (x, y, r, c, alpha = 1) => {
      if (r < 0.15 || alpha <= 0) return
      g.globalAlpha = norm(alpha)
      g.fillStyle = c
      g.beginPath()
      g.arc(x, y, r, 0, TAU)
      g.fill()
    }
    const mist = (x, y, r, c, alpha) => {
      const grad = g.createRadialGradient(x, y, 0, x, y, r)
      grad.addColorStop(0, c)
      grad.addColorStop(1, c + '00')
      box(x - r, y - r, r * 2, r * 2, grad, alpha)
    }
    const line = (x, y, X, Y, c, alpha, w = 0.65) => {
      g.strokeStyle = c
      g.globalAlpha = norm(alpha)
      g.lineWidth = w
      g.beginPath()
      g.moveTo(x, y)
      g.lineTo(X, Y)
      g.stroke()
    }
    const spark = (x, y, r, c, alpha = 1) => {
      line(x - r, y, x + r, y, c, alpha * 0.78, 1)
      line(x, y - r * 1.65, x, y + r * 1.65, c, alpha, 1)
      dot(x, y, r * 0.26, '#fff', alpha)
    }
    const each = (N, fn) => {
      for (let i = 0; i < Math.min(seeds.length, Math.ceil(N * amount)); i += inc) fn(...seeds[i], i)
    }
    const { ink: white, sun: gold, accent: mint, sky, haze, surface, muted } = palette
    g.save()
    g.scale(canvas.width / W, canvas.height / H)
    box(0, 0, W, H, haze)
    if (n === 1 || n === 7 || n === 9) {
      mist(149, 137, 226, sky, 0.39)
      mist(289, 83, 183, sky, 0.42)
      each(148, (x, y, z, h) => dot(x * W, y * H, 0.35 + z, white, 0.35 + h * 0.6))
    }
    switch (n) {
      case 1: {
        g.translate(240, 125)
        g.rotate(-0.3)
        mist(0, 0, 100, mint, 0.42)
        each(1800, (x, y, z, h, k, i) => {
          const r = 250 * pow(x, 1.36),
            q = y > 0.76 ? z * TAU + a : (floor(z * 3) * TAU) / 3 + 5.2 * x + 1.15 * (h + k - 1) + a
          const X = r * cos(q),
            Y = 0.43 * r * sin(q) + 8 * (z - y)
          const c = r < 35 ? white : r < 85 ? gold : i % 3 ? sky : mint
          dot(X, Y, 0.4 + k * k * 1.2, c, 0.95 - 0.34 * x)
          if (i % 119 === 0) spark(X, Y, 4, c)
        })
        mist(0, 0, 32, gold, 0.85)
        mist(0, 0, 18, white, 0.95)
        spark(0, 0, 8, white)
        break
      }
      case 2: {
        mist(138, 145, 133, mint, 0.64)
        mist(353, 104, 138, gold, 0.36)
        each(1500, (x, y, z, h, k) => {
          const X = 540 * ((x + t * (k > 0.5 ? 1 : 2)) % 1) - 30
          const curve = (v) =>
            119 +
            47 * sin(v / 86 + 0.4 * cos(a)) +
            55 * sin(5.2 * y + v / 98 + 0.48 * sin(a)) +
            (z - h) * y * 31
          const Y = curve(X),
            c = y > 0.66 ? gold : y > 0.26 ? mint : sky
          line(X - 5, curve(X - 5), X, Y, c, 0.34 + k * 0.45, 0.55 + h)
          if (z > 0.8) dot(X, Y, k * 1.4, white)
        })
        break
      }
      case 3: {
        mist(352, 129, 215, mint, 0.57)
        for (let z = 0; z <= 28; z += inc)
          for (let i = -42; i <= 42; i += 1 / amount) {
            const X = 240 + i * (6 + 0.25 * z)
            if (X < 0 || X > W) continue
            const Y =
              72 +
              4.25 * z +
              31 * sin(i * 0.13 + 0.13 * z + a) +
              14 * cos(z * 0.28 - 0.26 * i - 2 * a)
            dot(X, Y, 0.8 + z * 0.039, [gold, mint, sky, sky][floor(z / 8)], 0.51 + 0.016 * z)
          }
        break
      }
      case 4: {
        mist(289, 133, 199, mint, 0.48)
        mist(70, 204, 168, mint, 0.34)
        each(132, (x, y, z, h, k) => {
          const X = x * 500 - 10 + 13 * sin(a + 8 * z),
            Y = y * 280 - 12 + 18 * cos(a + 7 * k),
            c = k > 0.38 ? mint : sky
          const alpha = 0.68 + 0.29 * cos(a + 7 * h)
          if (h > 0.9) dot(X, Y, 8 + 10 * z, c, 0.09)
          else {
            if (z > 0.48) mist(X, Y, 8 + z * 14, c, alpha * 0.54)
            dot(X, Y, 1 + 2 * z, c, alpha)
            if (z > 0.83) dot(X, Y, 1.35, white, alpha)
          }
        })
        break
      }
      case 5: {
        const [X, Y] = cursor || flight(t),
          points = []
        mist(X, Y, 175, sky, 0.6)
        each(90, (x, y, z, h, k) => {
          let dx = x * 500 + 20 * sin(a + k * 9) - X,
            dy = y * 250 + 16 * cos(a + z * 9) - Y
          const pull = 1 - 0.46 * norm(1 - hypot(dx, dy) / 172)
          points.push([X + dx * pull, Y + dy * pull, z])
        })
        points.forEach(([x, y, z], i) => {
          const near = norm(1 - hypot(x - X, y - Y) / 84)
          for (let j = 0; j < i; j++) {
            const [u, v] = points[j],
              f = norm(1 - hypot(x - u, y - v) / (low ? 112 : 84))
            if (f) line(x, y, u, v, sky, f * 0.82, 1)
          }
          if (near) line(x, y, X, Y, mint, near, 0.9)
          dot(x, y, 0.88 + 2 * z, near ? mint : sky)
        })
        spark(X, Y, 7, white)
        break
      }
      case 6: {
        const point = (p) =>
          track.length
            ? track[min(track.length - 1, floor((1 - p) * (track.length - 1)))]
            : flight(t - p * 0.29)
        const [X, Y] = point(0)
        mist(X, Y, 111, gold, 0.45)
        each(600, (x, y, z, h, k) => {
          const [u, v] = point(x),
            width = x * 35 + 7,
            c = x > 0.5 ? sky : x > 0.13 ? gold : gold
          dot(
            u + (y - h) * width,
            v + (z - k) * width,
            (0.62 + 2.1 * h) * (1 - 0.45 * x),
            c,
            1 - x * x,
          )
          if (k > 0.974) spark(u + (y - h) * width, v + (z - k) * width, 4, white, 1 - x)
        })
        mist(X, Y, 24, gold, 0.86)
        spark(X, Y, 10, white)
        break
      }
      case 7: {
        const [X, Y] = cursor || [240, 108]
        const f = 1 - (1 - t) ** 3,
          prev = 1 - (1 - max(0, t - 0.085)) ** 3
        mist(X, Y, 159, gold, 0.36 * (1 - t))
        each(230, (x, y, z, h, k) => {
          const r = 55 + 119 * y,
            q = TAU * x,
            dx = r * cos(q),
            dy = r * sin(q),
            c = k > 0.65 ? gold : k > 0.3 ? gold : sky
          const u = X + dx * f,
            v = Y + dy * f + 80 * t * t,
            alpha = norm((1 - t) * 1.54)
          line(
            X + dx * prev,
            Y + dy * prev + 80 * max(0, t - 0.085) ** 2,
            u,
            v,
            c,
            alpha * 0.77,
            0.8 + z,
          )
          dot(u, v, 1.1 + z, c, alpha)
          if (h > 0.9) spark(u, v, 4, white, alpha)
        })
        if (t === 0 || t === 1) spark(X, Y, 7, gold)
        break
      }
      case 8: {
        const f = smooth(min(t * 3, 1)),
          radius = 42 + sin(f * PI) * 8
        dot(240, 128, radius, surface)
        g.beginPath()
        g.moveTo(240, 148)
        g.bezierCurveTo(192, 117, 226, 99, 240, 118)
        g.bezierCurveTo(254, 99, 288, 117, 240, 148)
        g.fillStyle = t ? mint : muted
        g.fill()
        if (t > 0 && t < 1)
          each(44, (x, y, z, h, k, i) => {
            const r = 35 + (32 + 48 * y) * (1 - (1 - t) ** 3),
              q = x * TAU
            const u = 240 + cos(q) * r,
              v = 128 + sin(q) * r,
              c = k > 0.5 ? mint : gold
            if (i % 3 === 0) spark(u, v, 5, c, norm((1 - t) * 2))
            else dot(u, v, 1 + 2 * h, c, norm((1 - t) * 2))
          })
        break
      }
      case 9:
      case 10: {
        const arr = pixels(n)
        arr.forEach(([x, y, c], i) => {
          const [u, v, h, j] = seeds[i % seeds.length]
          if (n === 9) {
            const free = 1 - smooth(t * 1.8 - (x - 115) / 360 - h * 0.12)
            if ((low && i % 2 && free > 0.05) || (amount < 1 && u > amount)) return
            dot(
              x + free * (u - 0.35) * 336,
              y + free * (v - 0.5) * 227,
              (1.48 - 0.55 * free) * Math.max(1, amount),
              j > 0.75 ? gold : j > 0.65 ? sky : white,
              0.99 - 0.44 * free,
            )
          } else {
            const free = smooth(2 * t - (x - 140) / 270 - h * 0.14)
            if ((low && i % 2 && free > 0.05) || (amount < 1 && u > amount)) return
            const size = (5.3 - 3.9 * free) * Math.max(1, amount)
            box(
              x - free * (38 + 130 * u),
              y + free * (v - 0.5) * 150,
              size,
              size,
              c,
              1 - free * free,
            )
          }
        })
        if (n === 10 && t > 0.84) {
          g.globalAlpha = smooth((t - 0.84) / 0.16)
          g.fillStyle = white
          g.textAlign = 'center'
          g.font = '600 24px ' + palette.font
          g.fillText('折光 · 山海', 240, 139)
        }
        break
      }
    }
    g.restore()
  }
  return { paint, durations, sample }
})()

const studyEngine = createStudies(sceneColors())
export {particleDemo, studyEngine, createStudies}
