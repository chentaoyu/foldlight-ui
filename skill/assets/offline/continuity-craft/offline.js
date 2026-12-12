(() => {
  // continuity-craft-original/src/data/patterns-1-4.js
  var PATTERNS_1_4 = [
    // ===================== 1.0 SPATIAL CONTINUITY (8) =====================
    {
      id: "1.1",
      edition: "1.0",
      theme: "white",
      title: "Shared-Element Navigation",
      subtitle: "Row title and thumbnail morph directly into page header and hero.",
      curve: "cubic-bezier(.32, .72, 0, 1)",
      duration: "520ms mobile \xB7 350ms desktop",
      promptEn: "Upgrade list-to-detail navigation with spatial continuity: morph the clicked row title into the detail page heading, expand its thumbnail into the hero media, and contract the previous title into the back button. Fade detail body copy in only past 50% displacement and allow instant mid-flight back interruption.",
      promptZh: "\u7ED9\u5217\u8868\u8FDB\u8BE6\u60C5\u9875\u52A0\u4E0A\u7A7A\u95F4\u8FDE\u7EED\u6027\u8FC7\u6E21\uFF1A\u70B9\u51FB\u5217\u8868\u884C\u65F6\uFF0C\u884C\u6807\u9898\u5EF6\u7EED\u7F29\u653E\u4E3A\u8BE6\u60C5\u9875\u4E3B\u6807\u9898\uFF0C\u7F29\u7565\u56FE\u5EF6\u5C55\u4E3A\u5934\u56FE\uFF0C\u539F\u9875\u9762\u6807\u9898\u6536\u4E3A\u8FD4\u56DE\u6309\u94AE\uFF1B\u8BE6\u60C5\u6B63\u6587\u4F4D\u79FB\u8FC7 50% \u540E\u518D\u6DE1\u5165\u9632\u91CD\u5F71\uFF0C\u52A8\u753B\u4E2D\u9014\u6309\u8FD4\u56DE\u5FC5\u987B\u80FD\u4ECE\u5F53\u524D\u5E27\u539F\u8DEF\u9000\u56DE\u3002",
      code: `/* FLIP shared element \u2014 GPU transform only */
const dx = from.left - to.left, dy = from.top - to.top;
const sx = from.width / to.width, sy = from.height / to.height;
el.animate([
  { transform: \`translate(\${dx}px, \${dy}px) scale(\${sx}, \${sy})\` },
  { transform: 'none' }
], { duration: 480, easing: 'cubic-bezier(.32, .72, 0, 1)' });`
    },
    {
      id: "1.2",
      edition: "1.0",
      theme: "dark",
      title: "Card Expand & Pull Dismiss",
      subtitle: "Card frame, radius, and cover expand into an opaque view; pull shrinks to 0.82.",
      curve: "cubic-bezier(.32, .72, 0, 1)",
      duration: "500ms mobile \xB7 340ms desktop",
      promptEn: "Expand clicked cards directly from their grid slot using transform-only FLIP. Keep the expanding panel fully opaque, scale the single-line title directly without cross-fade duplication, fade body copy past 50%, and support 1:1 pull-to-dismiss shrinking toward 0.82 back into the origin slot.",
      promptZh: "\u5361\u7247\u70B9\u51FB\u65F6\u4ECE\u539F\u7F51\u683C\u5751\u4F4D\u76F4\u63A5\u5C55\u5F00\u4E3A\u6B63\u6587\u9762\u677F\uFF1A\u5168\u7A0B\u4FDD\u6301\u4E0D\u900F\u660E\u9632\u6B62\u900F\u51FA\u5E95\u5C42\u6587\u5B57\uFF0C\u5355\u884C\u6807\u9898\u76F4\u63A5\u7F29\u653E\u5B57\u53F7\u7981\u6B62\u590D\u5236\u8282\u70B9\u4EA4\u53C9\u6DE1\u5316\uFF0C\u5176\u4F59\u5185\u5BB9\u8FC7\u534A\u6DE1\u5165\uFF1B\u652F\u6301 1:1 \u4E0B\u62C9\u7F29\u5C0F\u81F3 0.82 \u5E76\u6CBF\u539F\u8DEF\u7F29\u56DE\u5BF9\u5E94\u5361\u7247\u4F4D\u3002",
      code: `/* 1:1 pull-to-dismiss scaling toward 0.82 */
const progress = Math.min(1, Math.max(0, dy / 160));
const scale = 1 - progress * 0.18;
card.style.transform = \`translateY(\${dy}px) scale(\${scale})\`;`
    },
    {
      id: "1.3",
      edition: "1.0",
      theme: "dark",
      title: "Mini Bar Depth Expand",
      subtitle: "Mini player morphs to full sheet while background scales to 0.94 and dims 30%.",
      curve: "cubic-bezier(.32, .72, 0, 1)",
      duration: "540ms mobile \xB7 360ms desktop",
      promptEn: "Morph the bottom mini player bar into a full opaque sheet where cover art, title, and primary control FLIP to their new slots. Simultaneously scale the underlying page to 0.94 and dim it by 30% to establish unmistakable Z-axis depth.",
      promptZh: "\u8FF7\u4F60\u64AD\u653E\u6761\u6216\u60AC\u6D6E\u80F6\u56CA\u5C55\u5F00\u4E3A\u5B8C\u6574\u9762\u677F\u65F6\uFF0C\u5C01\u9762\u3001\u6807\u9898\u4E0E\u4E3B\u6309\u94AE\u5404\u81EA\u7528 FLIP \u98DE\u5165\u65B0\u4F4D\u7F6E\uFF1B\u9762\u677F\u4FDD\u6301\u5B8C\u5168\u4E0D\u900F\u660E\uFF0C\u540C\u65F6\u5E95\u5C42\u9875\u9762\u7F29\u653E\u81F3 0.94 \u5E76\u538B\u6697 30% \u5EFA\u7ACB\u666F\u6DF1\u5C42\u6B21\u3002",
      code: `/* Underlying surface recedes on sheet expand */
feed.style.transform = \`scale(\${lerp(1, 0.94, p)})\`;
veil.style.opacity = String(p * 0.30);`
    },
    {
      id: "1.4",
      edition: "1.0",
      theme: "white",
      title: "Search Bar Dock & FLIP Filter",
      subtitle: "Search input glides to top bar while matching rows slide smoothly upward.",
      curve: "cubic-bezier(.32, .72, 0, 1)",
      duration: "380ms",
      promptEn: "When focusing search, glide the search bar into the top bar, fade out the page title within 30%, and slide in the cancel button. As the user types, reuse existing row DOM nodes and FLIP-translate matching items smoothly into result order while non-matches fade out.",
      promptZh: "\u805A\u7126\u641C\u7D22\u6846\u65F6\u641C\u7D22\u6846\u5E73\u6ED1\u4E0A\u79FB\u81F3\u9876\u680F\u3001\u539F\u9875\u9762\u6807\u9898\u524D 30% \u6DE1\u51FA\u3001\u53D6\u6D88\u6309\u94AE\u6ED1\u5165\uFF1B\u8F93\u5165\u7B5B\u9009\u65F6\u590D\u7528\u539F\u5217\u8868\u8282\u70B9\u5E76\u6309 FLIP \u8BA9\u5339\u914D\u9879\u4ECE\u539F\u4F4D\u7F6E\u5E73\u6ED1\u6ED1\u5411\u9876\u90E8\uFF0C\u672A\u5339\u914D\u9879\u67D4\u548C\u6DE1\u51FA\u3002",
      code: `/* Measure before filter, apply filter, invert Y delta */
const dy = prevRect.top - nextRect.top;
row.animate([{ transform: \`translateY(\${dy}px)\` }, { transform: 'none' }], {
  duration: 360, easing: 'cubic-bezier(.32, .72, 0, 1)'
});`
    },
    {
      id: "1.5",
      edition: "1.0",
      theme: "dark",
      title: "Zero-Redraw Chart Expand",
      subtitle: "Compact summary bars grow directly into full chart columns without redraw.",
      curve: "cubic-bezier(.32, .72, 0, 1)",
      duration: "520ms",
      promptEn: "Expand metric summary cards into full charts by morphing the exact same sparkline or mini bars into full chart bars via transform-only FLIP. Scale summary numbers proportionally and delay axis labels until past 50% progress \u2014 never destroy and redraw the chart.",
      promptZh: "\u6570\u636E\u6458\u8981\u5361\u7247\u5C55\u5F00\u4E3A\u5B8C\u6574\u56FE\u8868\u65F6\uFF0C\u5361\u7247\u91CC\u7684\u5FAE\u7F29\u67F1\u5B50\u76F4\u63A5\u901A\u8FC7 transform \u8FDE\u7EED\u5EF6\u5C55\u4E3A\u5927\u56FE\u8868\u67F1\u4F53\uFF0C\u6838\u5FC3\u6570\u5B57\u6309\u6BD4\u4F8B\u653E\u5927\uFF0C\u6A2A\u8F74\u523B\u5EA6\u7B49\u52A8\u753B\u8FC7 50% \u518D\u6DE1\u5165\uFF0C\u7981\u6B62\u9500\u6BC1\u91CD\u7ED8\u3002",
      code: `/* Morph every mini bar to its exact target bar rect */
bars.forEach((bar, i) => flipFromRect(bar, miniBarRects[i], 500));`
    },
    {
      id: "1.6",
      edition: "1.0",
      theme: "white",
      title: "Corner Popover & 25ms Stagger",
      subtitle: "Menu opens from trigger corner with 25ms staggered rows and gliding highlight.",
      curve: "cubic-bezier(.32, .72, 0, 1)",
      duration: "360ms + 25ms stagger",
      promptEn: "Anchor popovers and dropdown menus to the triggering button corner (transform-origin). Fade internal items in with a 25ms stagger after the shell opens halfway, glide a shared hover highlight pill with pointer movement, and FLIP-shift siblings smoothly on insert/remove.",
      promptZh: "\u5F39\u51FA\u83DC\u5355\u4EE5\u89E6\u53D1\u6309\u94AE\u8FB9\u89D2\u4E3A\u539F\u70B9\u7F29\u653E\u5C55\u5F00\uFF0C\u5C55\u5F00\u5927\u534A\u540E\u5185\u90E8\u6761\u76EE\u95F4\u9694 25ms \u4F9D\u6B21\u6DE1\u5165\uFF0C\u60AC\u505C\u9AD8\u4EAE\u5757\u968F\u5149\u6807\u5E73\u6ED1\u6ED1\u52A8\uFF1B\u65B0\u589E\u6216\u5220\u9664\u6761\u76EE\u65F6\u5176\u4F59\u9879\u7528 FLIP \u5E73\u79FB\u817E\u4F4D\u3002",
      code: `.popover { transform-origin: top right; }
/* Stagger menu items by 25ms */
items.forEach((el, i) => el.animate(fadeSlide, { delay: 90 + i * 25, duration: 220 }));`
    },
    {
      id: "1.7",
      edition: "1.0",
      theme: "dark",
      title: "Elastic Shared Tab Capsule",
      subtitle: "Single active pill stretches mid-flight with 15% height squash before settling.",
      curve: "cubic-bezier(.32, .72, 0, 1)",
      duration: "420ms mobile \xB7 280ms desktop",
      promptEn: "Share one active selection capsule across all tabs. On switch, lead with the front edge and trail with the rear edge so the pill stretches horizontally and compresses height by ~15% at peak velocity, then settles cleanly while panel content slides from the chosen tab side.",
      promptZh: "\u9876\u90E8\u6807\u7B7E\u6216\u5206\u6BB5\u63A7\u4EF6\u5171\u7528\u540C\u4E00\u4E2A\u9009\u4E2D\u80F6\u56CA\uFF1A\u5207\u6362\u65F6\u524D\u7F18\u5148\u8D70\u3001\u540E\u7F18\u8DDF\u8FDB\uFF0C\u9014\u4E2D\u6C34\u5E73\u4F38\u5C55\u4E14\u6700\u957F\u5904\u9AD8\u5EA6\u538B\u7F29\u7EA6 15%\uFF0C\u5230\u8FBE\u540E\u56DE\u5F39\u843D\u4F4D\uFF0C\u4E0B\u65B9\u5185\u5BB9\u4ECE\u76EE\u6807\u6807\u7B7E\u540C\u4FA7\u6ED1\u5165\u3002",
      code: `/* Leading edge faster, trailing edge lags -> natural stretch + 15% squash */
const lead = easeApple(clamp(u * 1.32, 0, 1));
const trail = easeApple(clamp((u - 0.14) / 0.86, 0, 1));
capsule.style.transform = \`scaleY(\${1 - Math.min(0.15, stretch * 0.12)})\`;`
    },
    {
      id: "1.8",
      edition: "1.0",
      theme: "white",
      title: "Orthogonal FLIP Layout Reorder",
      subtitle: "Cards glide seamlessly between slots via pure transform without diagonal overlap.",
      curve: "cubic-bezier(.32, .72, 0, 1)",
      duration: "440ms",
      promptEn: "Animate grid-to-list switches, sorting, and insertions with First-Last-Invert-Play using transform only. Avoid diagonal collisions across grid rows and respect prefers-reduced-motion with a 150ms fade fallback.",
      promptZh: "\u7F51\u683C\u5207\u5217\u8868\u3001\u6392\u5E8F\u6216\u589E\u5220\u6761\u76EE\u65F6\uFF0C\u7528\u7EAF transform FLIP \u8BA9\u6BCF\u5F20\u5361\u7247\u4ECE\u65E7\u5750\u6807\u5E73\u6ED1\u79FB\u5411\u65B0\u5750\u6807\uFF0C\u907F\u514D\u8DE8\u884C\u659C\u7A7F\u906E\u6321\uFF1B\u7CFB\u7EDF\u5F00\u542F\u51CF\u5F31\u52A8\u6001\u6548\u679C\u65F6\u964D\u7EA7\u4E3A 150ms \u6DE1\u5165\u6DE1\u51FA\u3002",
      code: `/* Standard FLIP loop */
const before = mapRects(nodes);
applyOrder();
nodes.forEach(el => invertAndPlay(el, before.get(el.id)));`
    },
    // ===================== 2.0 STATE CONTINUITY (6) =====================
    {
      id: "2.1",
      edition: "2.0",
      theme: "white",
      title: "Auto-Height Dynamic Island",
      subtitle: "Container breathes smoothly across Ready, Analyzing, and Verified dimensions.",
      curve: "cubic-bezier(.22, 1.10, .36, 1)",
      duration: "560ms spring",
      promptEn: "Animate inline status pills and dynamic containers cleanly between varying widths and heights instead of snapping abruptly. Blur-fade outgoing content within the first 35% and bring incoming content in past 35% to eliminate double-text ghosting.",
      promptZh: "\u7075\u52A8\u5C9B\u5F0F\u81EA\u9002\u5E94\u5BB9\u5668\uFF1A\u5F53\u80F6\u56CA\u6216\u5F39\u7A97\u5728\u7A7A\u95F2\u3001\u5206\u6790\u3001\u5B8C\u6210\u72B6\u6001\u95F4\u5207\u6362\u65F6\uFF0C\u6D4B\u91CF\u524D\u540E\u5C3A\u5BF8\u5E73\u6ED1\u547C\u5438\u8FC7\u6E21\u5BBD\u9AD8\u4E0E\u5706\u89D2\uFF0C\u65E7\u5185\u5BB9\u524D 35% \u67D4\u548C\u6A21\u7CCA\u9000\u573A\u3001\u65B0\u5185\u5BB9 35% \u540E\u6D6E\u73B0\uFF0C\u544A\u522B\u556A\u4E00\u4E0B\u6491\u5F00\u3002",
      code: `/* Auto-height + width spring morph */
island.style.width = lerp(prev.w, next.w, easeSpring(u)) + 'px';
island.style.height = lerp(prev.h, next.h, easeSpring(u)) + 'px';`
    },
    {
      id: "2.2",
      edition: "2.0",
      theme: "dark",
      title: "Morphing Action Button",
      subtitle: "Button presses to 0.94, contracts to circular spinner, and blooms into Sent \u2713.",
      curve: "cubic-bezier(.22, 1.10, .36, 1)",
      duration: "520ms per phase",
      promptEn: "Keep primary action state inside the button itself rather than spawning detached toasts: tactile press to scale(0.95), contract width into a circular spinner (width === height), then spring-expand into a confirmation pill with checkmark.",
      promptZh: "\u6309\u94AE\u539F\u5730\u72B6\u6001\u95ED\u73AF\uFF1A\u70B9\u51FB\u4E3B\u6309\u94AE\u6309\u4E0B\u7F29\u81F3 0.95 \u56DE\u5F39\uFF0C\u52A0\u8F7D\u6001\u539F\u5730\u6536\u7F29\u6210\u7B49\u5BBD\u5706\u73AF\u65CB\u8F6C\uFF0C\u5B8C\u6210\u540E\u518D\u5F39\u7C27\u8212\u5C55\u6210\u5E26\u7EFF\u52FE\u7684\u5B8C\u6210\u80F6\u56CA\uFF0C\u72B6\u6001\u95ED\u73AF\u5168\u90E8\u7559\u5728\u89E6\u53D1\u70B9\u672C\u8EAB\u3002",
      code: `/* Keep width === height during loading phase */
btn.style.width = phase === 'loading' ? '56px' : (phase === 'done' ? '132px' : '196px');`
    },
    {
      id: "2.3",
      edition: "2.0",
      theme: "dark",
      title: "Stacked Toast Deck",
      subtitle: "Older notifications recede to 0.93 / 0.86 scale and fan open smoothly on hover.",
      curve: "cubic-bezier(.32, .72, 0, 1)",
      duration: "440ms",
      promptEn: "Stack multiple toast notifications in depth (1.0 / 0.93 / 0.86 scale with stepped Y-offset and opacity) so they stay compact. On hover or tap, smoothly fan all cards into equal vertical spacing at full scale.",
      promptZh: "\u53C2\u8003 Sonner \u4E0E iOS \u901A\u77E5\u4E2D\u5FC3\uFF0C\u6700\u65B0\u901A\u77E5\u4FDD\u6301 scale 1.0\uFF0C\u5176\u4F59\u4F9D\u6B21\u4EE5 0.93\u30010.86 \u7F29\u653E\u4E0E\u9012\u51CF\u900F\u660E\u5EA6\u9000\u540E\u53E0\u653E\uFF0C\u60AC\u505C\u6216\u70B9\u51FB\u65F6\u5E73\u6ED1\u7B49\u8DDD\u644A\u5F00\u3002",
      code: `/* Depth stack -> fanned list via pure transform */
const s = lerp(1 - i * 0.07, 1, open);
const y = lerp(baseY - i * 14, i * 86, open);
toast.style.transform = \`translateY(\${y}px) scale(\${s})\`;`
    },
    {
      id: "2.4",
      edition: "2.0",
      theme: "white",
      title: "Tabular Odometer Counter",
      subtitle: "Independent vertical digit strips roll smoothly with zero horizontal jitter.",
      curve: "cubic-bezier(.32, .72, 0, 1)",
      duration: "680ms + 30ms stagger",
      promptEn: "Lock numeric counters with font-variant-numeric: tabular-nums and animate each changed digit vertically inside an overflow-clipped slot with subtle per-digit stagger. Pair with 0ms optimistic updates and a brief horizontal shake on async rollback.",
      promptZh: "\u6240\u6709\u5B9E\u65F6\u4F59\u989D\u4E0E\u8BA1\u6570\u9501\u6B7B font-variant-numeric: tabular-nums\uFF0C\u6309\u4F4D\u7EB5\u5411\u6EDA\u8F6E\u5207\u6362\u5E76\u52A0 30ms \u5FAE\u4EA4\u9519\uFF0C\u675C\u7EDD\u6A2A\u5411\u5BBD\u5EA6\u6296\u52A8\uFF1B\u4EA4\u4E92 0ms \u4E50\u89C2\u843D\u4F4D\uFF0C\u5931\u8D25\u518D\u8F7B\u5FAE\u6C34\u5E73\u6296\u52A8\u56DE\u6EDA\u3002",
      code: `.digits { font-variant-numeric: tabular-nums; }
.digit-win { height: 1em; overflow: hidden; }
.digit-strip { transform: translateY(calc(var(--n) * -1em)); }`
    },
    {
      id: "2.5",
      edition: "2.0",
      theme: "white",
      title: "Calm AI Streaming & Thinking",
      subtitle: "Thinking panel collapses to one line as words fade softly behind a living dot.",
      curve: "cubic-bezier(.32, .72, 0, 1)",
      duration: "145ms / word",
      promptEn: "Polish AI streaming UI by placing reasoning traces in a smooth auto-height container that collapses to one line once answering begins. Fade each word in smoothly with a 5px upward lift led by a breathing dot \u25CF, never hijacking user scroll.",
      promptZh: "\u4F18\u5316 AI \u6D41\u5F0F\u8F93\u51FA\u754C\u9762\uFF1A\u601D\u8003\u8FC7\u7A0B\u653E\u5165\u81EA\u52A8\u6491\u9AD8\u5BB9\u5668\u5E76\u5728\u5F00\u59CB\u56DE\u7B54\u65F6\u5E73\u6ED1\u6536\u6210\u4E00\u884C\u8017\u65F6\uFF1B\u6B63\u6587\u6309\u8BCD\u505A\u77ED\u4F4D\u79FB\u67D4\u548C\u6E10\u663E\uFF0C\u914D\u547C\u5438\u5706\u70B9\u7D27\u8DDF\u8BCD\u5C3E\uFF0C\u7528\u6237\u4E0A\u7FFB\u5386\u53F2\u65F6\u7EDD\u4E0D\u5F3A\u62A2\u6EDA\u52A8\u6761\u3002",
      code: `/* Calm per-word entrance */
word.style.opacity = easeApple(p);
word.style.transform = \`translateY(\${(1 - p) * 5}px)\`;`
    },
    {
      id: "2.6",
      edition: "2.0",
      theme: "dark",
      title: "Directional Step Sheet",
      subtitle: "Multi-step flow stays in one persistent modal with organic height adaptation.",
      curve: "cubic-bezier(.32, .72, 0, 1)",
      duration: "480ms",
      promptEn: "Keep multi-step onboarding or checkout inside one persistent sheet. Animate container height smoothly to match each step while outgoing content exits directionally (0\u201334%) and incoming content enters from the opposite side (44\u2013100%).",
      promptZh: "\u591A\u6B65\u9AA4\u5F15\u5BFC\u6216\u652F\u4ED8\u6D41\u590D\u7528\u540C\u4E00\u4E2A\u5F39\u7A97\u5916\u6846\uFF1A\u9AD8\u5EA6\u968F\u6BCF\u4E00\u6B65\u5185\u5BB9\u5E73\u6ED1\u547C\u5438\u4F38\u7F29\uFF0C\u65E7\u9875\u524D 34% \u5411\u53CD\u65B9\u5411\u9000\u573A\u3001\u65B0\u9875\u8FC7 44% \u4ECE\u884C\u8FDB\u65B9\u5411\u6ED1\u5165\uFF0C\u9876\u90E8\u6B65\u9AA4\u6761\u540C\u6B65\u5F39\u6027\u79FB\u52A8\u3002",
      code: `/* Anti-ghosting directional step swap */
outSlide.style.opacity = clamp(1 - u / 0.34, 0, 1);
inSlide.style.opacity  = clamp((u - 0.44) / 0.56, 0, 1);`
    },
    // ===================== 3.0 TACTILE PHYSICS (6) =====================
    {
      id: "3.1",
      edition: "3.0",
      theme: "white",
      title: "Viscoelastic Island Split",
      subtitle: "Secondary orb bridges and detaches via SVG surface-tension goo filter.",
      curve: "cubic-bezier(.20, 1.18, .34, 1)",
      duration: "900ms split",
      promptEn: "Split a secondary live activity badge from a primary capsule using an SVG feGaussianBlur + alpha feColorMatrix goo filter on the silhouette layer only, rendering sharp foreground text/icons in an unfiltered layer directly above.",
      promptZh: "\u7075\u52A8\u5C9B\u53CC\u6D3B\u52A8\u6DB2\u6001\u5206\u79BB\uFF1A\u4EC5\u5BF9\u5E95\u5C42\u9ED1\u8272\u8F6E\u5ED3\u5E94\u7528 SVG \u9AD8\u65AF\u6A21\u7CCA\u52A0\u900F\u660E\u5EA6\u77E9\u9635\u7C98\u8FDE\u6EE4\u955C\u505A\u51FA\u6C34\u94F6\u62C9\u4E1D\u611F\uFF0C\u524D\u666F\u56FE\u6807\u548C\u6587\u5B57\u653E\u5728\u72EC\u7ACB\u672A\u6EE4\u955C\u5C42\u4FDD\u6301\u7EDD\u5BF9\u9510\u5229\uFF0C\u5206\u79BB\u8FC7 35% \u518D\u6DE1\u5165\u6B21\u7EA7\u56FE\u6807\u3002",
      code: `<filter id="goo">
  <feGaussianBlur in="SourceGraphic" stdDeviation="11" result="b"/>
  <feColorMatrix in="b" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -10"/>
</filter>`
    },
    {
      id: "3.2",
      edition: "3.0",
      theme: "dark",
      title: "Elastic Velocity Slider",
      subtitle: "Value pill tilts with drag velocity; overdrag stretches track like rubber.",
      curve: "velocity torque + spring release",
      duration: "realtime",
      promptEn: "Tilt the floating slider readout dynamically from drag velocity (clamped to \xB116deg). When dragging past 0% or 100%, apply rubber-band stretchX and squashY resistance to the track and spring smoothly back on release.",
      promptZh: "\u6A61\u76AE\u7B4B\u52A0\u901F\u5EA6\u6ED1\u5757\uFF1A\u6839\u636E\u62D6\u62FD\u901F\u5EA6\u5B9E\u65F6\u8BA1\u7B97\u4E0A\u65B9\u8BFB\u6570\u6C14\u6CE1\u503E\u89D2\uFF08\u9650\u5236\u5728\u6B63\u8D1F 16 \u5EA6\u5185\uFF09\uFF1B\u62D6\u8FC7 0% \u6216 100% \u8FB9\u754C\u65F6\u5BF9\u6ED1\u8F68\u65BD\u52A0\u6A2A\u5411\u62C9\u4F38\u52A0\u7EB5\u5411\u538B\u6241\u7684\u6A61\u76AE\u7B4B\u963B\u5C3C\uFF0C\u677E\u624B\u5F39\u7C27\u56DE\u4F4D\u3002",
      code: `const tilt = clamp(vel * 11.5, -16, 16);
track.style.transform = \`scaleX(\${1 + over * 0.6}) scaleY(\${1 - over * 0.4})\`;
bubble.style.transform = \`translateX(-50%) rotate(\${tilt}deg)\`;`
    },
    {
      id: "3.3",
      edition: "3.0",
      theme: "dark",
      title: "Magnetic Pull Button",
      subtitle: "Pointer gravity gently attracts button frame with deeper inner label parallax.",
      curve: "Gaussian field + spring return",
      duration: "realtime",
      promptEn: "Within a ~155px magnetic radius, pull the button frame smoothly toward the cursor via Gaussian falloff (~34% of delta) while pulling its inner label slightly further (+16%) for tactile depth. Keep hit bounds anchored to rest position.",
      promptZh: "\u78C1\u5438\u53CC\u5C42\u89C6\u5DEE\u6309\u94AE\uFF1A\u5728\u7EA6 155px \u5F15\u529B\u534A\u5F84\u5185\uFF0C\u6309\u9AD8\u65AF\u8870\u51CF\u5C06\u6309\u94AE\u5916\u6846\u5411\u5149\u6807\u504F\u79FB 34%\uFF0C\u5185\u90E8\u6587\u5B57\u518D\u591A\u504F\u79FB 16% \u5236\u9020\u7EC6\u817B\u89C6\u5DEE\uFF1B\u5149\u6807\u79BB\u5F00\u540E\u5F39\u7C27\u56DE\u4F4D\u4E14\u70B9\u51FB\u70ED\u533A\u4FDD\u6301\u951A\u5B9A\u539F\u4F4D\u3002",
      code: `const g = Math.exp(-Math.pow(dist / 155, 2));
btn.style.transform = \`translate(\${dx * 0.34 * g}px, \${dy * 0.34 * g}px)\`;
label.style.transform = \`translate(\${dx * 0.16 * g}px, \${dy * 0.16 * g}px)\`;`
    },
    {
      id: "3.4",
      edition: "3.0",
      theme: "white",
      title: "Gaussian Magnification Dock",
      subtitle: "Icons swell continuously along a smooth bell curve under cursor sweep.",
      curve: "exp(-dist\xB2 / 2\u03C3\xB2)",
      duration: "realtime",
      promptEn: "Scale dock icons continuously from horizontal pointer distance using a Gaussian curve (exp(-dx\xB2 / 92\xB2)), lifting active icons gently along Y while letting flex layout shift adjacent icons smoothly aside.",
      promptZh: "\u9AD8\u65AF\u6CE2\u6D6A\u653E\u5927 Dock\uFF1A\u7528\u6307\u9488\u5230\u5404\u56FE\u6807\u4E2D\u5FC3\u7684\u6C34\u5E73\u8DDD\u79BB\u4EE3\u5165\u9AD8\u65AF\u66F2\u7EBF\uFF0C\u8FDE\u7EED\u8BA1\u7B97\u6BCF\u4E2A\u56FE\u6807\u7684\u653E\u5927\u5C3A\u5BF8\u4E0E\u4E0A\u6D6E\u9AD8\u5EA6\uFF0C\u7531\u5F39\u6027\u5E03\u5C40\u987A\u6ED1\u63A8\u5F00\u90BB\u683C\uFF0C\u7981\u6B62\u5199\u6B7B\u9636\u8DC3\u8DF3\u53D8\u3002",
      code: `const g = Math.exp(-Math.pow(Math.abs(cursorX - iconCenterX) / 92, 2));
const size = lerp(56, 92, g);
icon.style.transform = \`translateY(\${-g * 18}px)\`;`
    },
    {
      id: "3.5",
      edition: "3.0",
      theme: "white",
      title: "Swipe-to-Action Tension Snap",
      subtitle: "Swiping past threshold snaps emerald confirmation pill and collapses row smoothly.",
      curve: "1:1 drag + spring snap",
      duration: "420ms collapse",
      promptEn: "Track list row swipe 1:1 with pointer. Show neutral gray under threshold; crossing the physical threshold triggers an unmistakable emerald color + spring scale pop. On release, collapse row height cleanly to 0 while siblings glide up.",
      promptZh: "\u5DE6\u6ED1\u5F20\u529B\u9608\u503C\u5438\u9644\uFF1A\u624B\u52BF 1:1 \u8DDF\u968F\uFF0C\u672A\u8FC7\u9608\u503C\u663E\u793A\u4E2D\u6027\u7070\uFF0C\u8DE8\u8FC7\u7269\u7406\u9608\u503C\u77AC\u95F4\u5207\u6362\u4E3B\u9898\u8272\u5E76\u89E6\u53D1\u5F39\u7C27\u7F29\u653E\u786E\u8BA4\uFF1B\u677E\u624B\u540E\u884C\u9AD8\u5E73\u6ED1\u5F52\u96F6\uFF0C\u4E0B\u65B9\u5217\u8868\u884C\u65E0\u7F1D\u4E0A\u79FB\u8865\u4F4D\u3002",
      code: `underlay.style.background = pastThreshold ? '#10B981' : '#8E8E98';
pill.style.transform = \`scale(\${0.88 + springPop * 0.18})\`;`
    },
    {
      id: "3.6",
      edition: "3.0",
      theme: "dark",
      title: "Specular 3D Tilt Metal Card",
      subtitle: "Rigid-body 3D tilt paired with low-contrast diagonal metallic sheen.",
      curve: "perspective(920px) \xB113\xB0",
      duration: "realtime",
      promptEn: "Tilt hero cards in subtle 3D perspective (clamped to \xB112deg) from pointer coordinates, paired with a low-contrast radial specular highlight and diagonal metallic reflection streak gliding smoothly across the surface.",
      promptZh: "\u5B9E\u4F53\u5361 3D \u7269\u7406\u503E\u8F6C\u4E0E\u626B\u5149\uFF1A\u8BBE\u7F6E 900px \u900F\u89C6\u5E76\u628A rotateX/Y \u514B\u5236\u5728\u6B63\u8D1F 12 \u5EA6\u5185\uFF0C\u540C\u6B65\u504F\u79FB\u4E00\u5C42\u4F4E\u900F\u660E\u5F84\u5411\u9AD8\u5149\u4E0E\u659C\u5411\u91D1\u5C5E\u53CD\u5149\u5E26\uFF0C\u5F00\u542F\u51CF\u5F31\u52A8\u6001\u6548\u679C\u65F6\u5168\u90E8\u5F52\u96F6\u3002",
      code: `card.style.transform = \`rotateX(\${-ny * 10.5}deg) rotateY(\${nx * 13.5}deg)\`;
sheen.style.transform = \`translate(\${nx * 110}px, \${ny * 75}px)\`;`
    },
    // ===================== 4.0 PRECISION INSTRUMENTS (6) =====================
    {
      id: "4.1",
      edition: "4.0",
      theme: "white",
      title: "Vernier Optical Ruler",
      subtitle: "Fine focal ticks elongate and brighten near center needle with edge mask fade.",
      curve: "Gaussian lens + mask-image",
      duration: "realtime",
      promptEn: "Build a camera-style vernier ruler scrubber: keep a crisp accent needle centered, elongate and darken ticks near center via Gaussian falloff, fade both ruler edges with horizontal mask-image, and lock the readout above to tabular-nums.",
      promptZh: "\u5149\u5B66\u7126\u8DDD\u523B\u5EA6\u5C3A\uFF1A\u4E2D\u592E\u56FA\u5B9A\u6781\u7EC6\u6307\u793A\u9488\uFF0C\u523B\u5EA6\u6309\u8DDD\u4E2D\u7EBF\u6C34\u5E73\u8DDD\u79BB\u4EE5\u9AD8\u65AF\u66F2\u7EBF\u8FDE\u7EED\u62C9\u957F\u53D8\u6DF1\uFF0C\u5BB9\u5668\u4E24\u4FA7\u52A0\u6A2A\u5411 mask-image \u7FBD\u5316\u6D88\u5931\uFF0C\u4E0A\u65B9\u8BFB\u6570\u9501\u6B7B tabular-nums\u3002",
      code: `const g = Math.exp(-Math.pow(dx / 56, 2));
tick.style.height = (baseH + g * 18) + 'px';
tick.style.opacity = 0.25 + g * 0.75;`
    },
    {
      id: "4.2",
      edition: "4.0",
      theme: "dark",
      title: "Split-Flap Mechanical Display",
      subtitle: "True 3D top fold-down and bottom reveal with hinge shadow and 85ms stagger.",
      curve: "3D rotateX 0\u2192-90\xB0 / 90\xB0\u21920",
      duration: "440ms + 85ms stagger",
      promptEn: "Split each display character into upper and lower halves across a 2px hinge. Fold the outgoing top flap rotateX(0 to -90deg) with progressive shadow in the first 50%, then swing the incoming bottom flap rotateX(90 to 0deg) in the second 50%, staggered 85ms per cell.",
      promptZh: "\u673A\u68B0 3D \u7FFB\u9875\u724C\uFF1A\u6BCF\u683C\u62C6\u6210\u4E0A\u4E0B\u9759\u6001\u5C42\u4E0E\u4E0A\u4E0B\u7FFB\u7247\uFF0C0%\u201350% \u8BA9\u65E7\u9876\u7247 rotateX \u4ECE 0 \u6298\u843D\u5230 -90 \u5EA6\u5E76\u52A0\u6DF1\u9634\u5F71\uFF0C50%\u2013100% \u8BA9\u65B0\u5E95\u7247\u4ECE +90 \u5EA6\u5C55\u5E73\u5230 0\uFF0C\u76F8\u90BB\u683C\u4EA4\u9519 85ms\u3002",
      code: `/* 0..0.5 fold top down; 0.5..1 swing new bottom in */
topFlap.style.transform = \`rotateX(\${-p * 90}deg)\`;
botFlap.style.transform = \`rotateX(\${(1 - p) * 90}deg)\`;`
    },
    {
      id: "4.3",
      edition: "4.0",
      theme: "dark",
      title: "3D Card Deck Shuffle",
      subtitle: "Front card arcs outward, swaps z-index at apex, and tucks smoothly behind stack.",
      curve: "cubic-bezier(.32, .72, 0, 1)",
      duration: "1100ms cycle",
      promptEn: "Stack 3 cards with stepped depth scale (1.0 / 0.93 / 0.86) and subtle alternating rotation. On shuffle, arc the front card right, drop its z-index behind the stack cleanly at 50% apex, and glide it into the back slot while remaining cards advance.",
      promptZh: "3D \u5361\u7247\u6808\u65E0\u9650\u6D17\u724C\uFF1A3 \u5F20\u5361\u6309 1.0 / 0.93 / 0.86 \u7F29\u653E\u53E0\u52A0\u5FAE\u503E\u89D2\uFF0C\u524D\u5361\u5E26\u503E\u89D2\u5411\u53F3\u4E0A\u65B9\u5212\u51FA\u5F27\u7EBF\uFF0C\u5728 50% \u9876\u70B9\u5904\u5207\u6362 z-index \u7ED5\u56DE\u6808\u5E95\uFF0C\u5176\u4F59\u4E24\u5361\u540C\u6B65\u653E\u5927\u524D\u79FB\u3002",
      code: `/* Swap z-index cleanly at apex (u === 0.5) */
card.style.zIndex = u < 0.5 ? 35 : 5;
card.style.transform = \`translate(\${x}px, \${y}px) rotate(\${rot}deg) scale(\${sc})\`;`
    },
    {
      id: "4.4",
      edition: "4.0",
      theme: "white",
      title: "Floating Selection Toolbar",
      subtitle: "Contextual pill springs directly above active text range without shifting prose.",
      curve: "cubic-bezier(.22, 1.14, .36, 1)",
      duration: "380ms",
      promptEn: "Measure the selected text range via getBoundingClientRect() and spring-pop a compact pill toolbar centered directly above it (scale 0.88\u21921.0 + 10px lift) without causing layout shift in surrounding copy.",
      promptZh: "\u6587\u672C\u9009\u533A\u60AC\u6D6E\u80F6\u56CA\uFF1A\u7528 getBoundingClientRect \u8BA1\u7B97\u9009\u533A\u6C34\u5E73\u4E2D\u70B9\u4E0E\u9876\u8FB9\uFF0C\u9009\u533A\u5B8C\u6210\u540E\u4EE5 scale 0.88 \u5230 1.0 \u914D\u5408 10px \u4E0A\u6D6E\u5F39\u7C27\u5F39\u51FA\u9ED1\u5E95\u5DE5\u5177\u6761\uFF0C\u7EDD\u4E0D\u6324\u52A8\u5468\u8FB9\u6B63\u6587\u6392\u7248\u3002",
      code: `const rect = selection.getRangeAt(0).getBoundingClientRect();
bar.style.left = rect.left + rect.width / 2 - barW / 2 + 'px';
bar.style.top  = rect.top - 56 + 'px';`
    },
    {
      id: "4.5",
      edition: "4.0",
      theme: "white",
      title: "Precision Rotary Dial",
      subtitle: "60 radial watch ticks illuminate around a 270\xB0 instrument sweep.",
      curve: "270\xB0 radial arc",
      duration: "realtime",
      promptEn: "Arrange 60 crisp radial SVG ticks along a 270deg arc around a clean circular dial. Light ticks up to the current angle with an accent highlight at the leading edge, rotate an inner indicator dot in sync, and show a centered tabular-nums readout.",
      promptZh: "\u745E\u58EB\u7CBE\u5BC6\u65CB\u94AE\u8868\u76D8\uFF1A\u6CBF 270 \u5EA6\u5706\u5F27\u6392\u5E03 60 \u6839\u653E\u5C04\u523B\u5EA6\uFF0C\u6309\u5F53\u524D\u89D2\u5EA6\u70B9\u4EAE\u5DF2\u626B\u8FC7\u523B\u5EA6\u5E76\u5728\u524D\u7AEF\u52A0\u67D4\u548C\u4E3B\u9898\u8272\u8FC7\u6E21\uFF0C\u5185\u76D8\u6307\u793A\u70B9\u4E0E\u4E2D\u592E\u7B49\u5BBD\u6570\u5B57\u540C\u6B65\u65CB\u8F6C\u3002",
      code: `const deg = -135 + (i / 59) * 270;
const headBoost = Math.exp(-Math.pow((i - activeIdx) / 3.5, 2));`
    },
    {
      id: "4.6",
      edition: "4.0",
      theme: "dark",
      title: "Variable Weight Typography Wave",
      subtitle: "Continuous wght axis breathes 220\u2192860 across individual letters with zero glow.",
      curve: "Gaussian wave \xB7 wght 220..860",
      duration: "realtime",
      promptEn: 'Split a display word into per-character spans and continuously drive font-variation-settings "wght" (220\u2192860), subtle vertical breathing, and luminance opacity via a sweeping Gaussian wave \u2014 zero neon glow.',
      promptZh: "\u53EF\u53D8\u5B57\u4F53\u5B57\u91CD\u5149\u6CE2\uFF1A\u5C06\u5355\u8BCD\u62C6\u6210\u5355\u5B57 span\uFF0C\u7528\u9AD8\u65AF\u6CE2\u51FD\u6570\u5B9E\u65F6\u9A71\u52A8 font-variation-settings \u7684 wght \u8F74\u5728 220 \u5230 860 \u4E4B\u95F4\u8FDE\u7EED\u547C\u5438\u53D8\u5316\uFF0C\u53E0\u4E00\u5C42\u514B\u5236\u660E\u6697\u8D77\u4F0F\uFF0C\u96F6\u9713\u8679\u5916\u53D1\u5149\u3002",
      code: `const g = Math.exp(-Math.pow((idx - wavePos) / 1.85, 2));
const wght = Math.round(220 + g * 640);
char.style.fontVariationSettings = \`'wght' \${wght}\`;`
    }
  ];

  // continuity-craft-original/src/data/patterns-5-8.js
  var PATTERNS_5_8 = [
    // ===================== 5.0 OPTICAL GLASS & SPATIAL FIELDS (6) =====================
    {
      id: "5.1",
      edition: "5.0",
      theme: "white",
      title: "WebGL2 Liquid Glass Lens",
      subtitle: "True 2.5D SDF convex edge refraction, RGB dispersion, and dual Fresnel rim.",
      curve: "GLSL ES 3.00 SDF refraction",
      duration: "realtime 60fps",
      promptEn: "Build real optical liquid glass in WebGL2 instead of flat CSS blur: compute a rounded-box SDF and refract background UVs along its edge gradient with subtle RGB chromatic dispersion (1.12 / 1.00 / 0.88), dual directional Fresnel rim lighting, and a soft floating shadow.",
      promptZh: "\u7528 WebGL2 \u5B9E\u73B0\u771F\u5B9E\u6DB2\u6001\u73BB\u7483\u900F\u955C\uFF08\u7981\u7528\u5EC9\u4EF7\u5E73\u9762 blur \u5145\u6570\uFF09\uFF1A\u8BA1\u7B97\u5706\u89D2\u80F6\u56CA\u8DDD\u79BB\u573A\u4E0E\u8FB9\u7F18\u68AF\u5EA6\uFF0C\u6CBF\u8FB9\u7F18\u505A\u51F8\u900F\u955C UV \u6298\u5C04\u5E76\u7ED9 RGB \u901A\u9053\u505A 1.12 / 1.00 / 0.88 \u8F7B\u8272\u6563\uFF0C\u53E0\u53CC\u65B9\u5411\u83F2\u6D85\u5C14\u4EAE\u8FB9\u4E0E\u60AC\u6D6E\u67D4\u5F71\u3002",
      code: `/* GLSL convex bevel refraction + micro RGB dispersion */
float bevel = pow(1.0 - clamp(-d / 34.0, 0.0, 1.0), 2.1);
vec2 disp = -sdGrad(p, halfSize, rad) * (bevel * 28.0);
vec3 col = vec3(
  texture(u_bg, uv + disp * 1.12 / res).r,
  texture(u_bg, uv + disp * 1.00 / res).g,
  texture(u_bg, uv + disp * 0.88 / res).b
);`
    },
    {
      id: "5.2",
      edition: "5.0",
      theme: "dark",
      title: "Fluted Ribbed Glass Curtain",
      subtitle: "Architectural vertical prism flutes optically slice glowing typography in GLSL.",
      curve: "cos(fract(x/22) * 2\u03C0)",
      duration: "realtime 60fps",
      promptEn: "Render an architectural fluted ribbed glass pane in WebGL2: compute periodic cylindrical slope cos(fract(x / 22.0) * 2\u03C0) to slice horizontal refraction coordinates, blend subtle vertical frost taps, and add whisper-thin ridge specular glints.",
      promptZh: "\u5EFA\u7B51\u957F\u8679\u538B\u7EB9\u73BB\u7483\u626B\u5149\uFF1A\u6309 22px \u7AD6\u6761\u5468\u671F\u7528 cos(phase * 2\u03C0) \u8BA1\u7B97\u6A2A\u5411\u6298\u5C04\u504F\u79FB\uFF0C\u6DF7\u5408\u8F7B\u5FAE\u7EB5\u5411\u67D4\u7126\u548C\u68F1\u810A\u5FAE\u9AD8\u5149\uFF0C\u8BA9\u8986\u76D6\u533A\u6298\u5C04\u5207\u7247\u4E0E\u672A\u8986\u76D6\u533A\u9510\u5229\u5B57\u8FF9\u5F62\u6210\u5F3A\u70C8\u5BF9\u6BD4\u3002",
      code: `float phase = fract((px.x - paneLeft) / 22.0);
float dx = cos(phase * 6.2831853) * 15.0;
vec3 refr = texture(u_bg, (px + vec2(dx, 0.0)) / res).rgb;`
    },
    {
      id: "5.3",
      edition: "5.0",
      theme: "dark",
      title: "Spatial Node-Graph Elastic Wire",
      subtitle: "Horizontal-tangent cubic B\xE9zier connector stretches smoothly with flowing pulses.",
      curve: "Cubic B\xE9zier + B(u) pulses",
      duration: "realtime",
      promptEn: "Connect movable canvas nodes with cubic B\xE9zier curves whose control handles remain strictly horizontal (dx = max(80, |x3 - x0| * 0.55)). Stream lightweight glowing signal pulses along B(u) with sin(u\u03C0) fade at both ports.",
      promptZh: "\u8282\u70B9\u753B\u5E03\u5F39\u6027\u8D1D\u585E\u5C14\u8FDE\u7EBF\uFF1A\u7AEF\u53E3\u95F4\u7528 3 \u6B21\u8D1D\u585E\u5C14\u76F8\u8FDE\u5E76\u9501\u5B9A\u6C34\u5E73\u63A7\u5236\u67C4\u8DE8\u5EA6\uFF0C\u786E\u4FDD\u4EFB\u610F\u62D6\u62FD\u4F4D\u7F6E\u5207\u7EBF\u90FD\u4E0D\u6298\u89D2\uFF0C\u4FE1\u53F7\u5149\u70B9\u76F4\u63A5\u6309\u8D1D\u585E\u5C14\u53C2\u6570\u65B9\u7A0B\u5300\u901F\u6D41\u52A8\u5E76\u5728\u4E24\u7AEF\u67D4\u548C\u6DE1\u5165\u6DE1\u51FA\u3002",
      code: `const dx = Math.max(80, Math.abs(x3 - x0) * 0.55);
const d = \`M \${x0} \${y0} C \${x0 + dx} \${y0}, \${x3 - dx} \${y3}, \${x3} \${y3}\`;`
    },
    {
      id: "5.4",
      edition: "5.0",
      theme: "white",
      title: "Optical 7\xD77 Pixel Loupe",
      subtitle: "Magnified 7\xD77 sampled pixel grid with dual-contrast reticle and live Hex badge.",
      curve: "Live ImageData sampler",
      duration: "realtime",
      promptEn: "Build a Figma-style circular color loupe: sample a 7x7 pixel neighborhood around the pointer from the underlying canvas, draw crisp magnified cells with hairline grid dividers, frame the center pixel with ink+white strokes, and update a tabular Hex pill below.",
      promptZh: "Figma 7\xD77 \u5149\u5B66\u50CF\u7D20\u53D6\u8272\u653E\u5927\u955C\uFF1A\u5B9E\u65F6\u8BFB\u53D6\u5149\u6807\u5468\u56F4 7\xD77 \u50CF\u7D20\u5728\u5706\u955C\u5185\u653E\u5927\u5E73\u94FA\uFF0C\u52A0\u6781\u7EC6\u7F51\u683C\u7EBF\u4E0E\u9ED1\u767D\u53CC\u5C42\u4E2D\u5FC3\u51C6\u661F\uFF0C\u4E0B\u65B9\u9ED1\u8272\u80F6\u56CA\u5B9E\u65F6\u8F93\u51FA\u7CBE\u786E Hex \u8272\u503C\u3002",
      code: `for (let gy = -3; gy <= 3; gy++)
  for (let gx = -3; gx <= 3; gx++)
    fillCell(gx + 3, gy + 3, sample(x + gx * 8, y + gy * 8));`
    },
    {
      id: "5.5",
      edition: "5.0",
      theme: "white",
      title: "VisionOS 3-Plane Depth Card",
      subtitle: "True preserve-3d Z-planes (0 / 34 / 56px) shift in stereo parallax with cast shadow.",
      curve: "perspective(900px) \xB7 Z-stack",
      duration: "realtime",
      promptEn: "Create a 3-plane spatial card using perspective(900px) and transform-style: preserve-3d. Place base at translateZ(0), floating mid-layer orb at translateZ(34px) with offset cast shadow at 4px, and foreground typography at translateZ(56px).",
      promptZh: "VisionOS \u4E09\u5C42\u7A7A\u95F4\u666F\u6DF1\u5361\uFF1A\u5F00\u542F 900px \u900F\u89C6\u4E0E preserve-3d\uFF0C\u628A\u5E95\u9762\u3001\u4E2D\u5C42\u60AC\u6D6E\u51E0\u4F55\u4F53\u4E0E\u524D\u666F\u6587\u5B57\u5206\u522B\u653E\u5728 translateZ 0px / 34px / 56px\uFF0C\u4E2D\u5C42\u6295\u5F71\u968F\u503E\u89D2\u53CD\u5411\u5FAE\u79FB\u3002",
      code: `.root { transform-style: preserve-3d; }
.base { transform: translateZ(0px); }
.orb  { transform: translateZ(34px); }
.fg   { transform: translateZ(56px); }`
    },
    {
      id: "5.6",
      edition: "5.0",
      theme: "dark",
      title: "Magnetic Dot-Matrix Field",
      subtitle: "153 micro-dots gently repel radially and illuminate into sky blue under probe.",
      curve: "Gaussian vector repulsion",
      duration: "realtime 60fps",
      promptEn: "Render a uniform Canvas dot lattice and compute Gaussian proximity to the pointer: gently push nearby dots radially outward along the unit vector while scaling radius and interpolating luminance into crisp sky blue.",
      promptZh: "\u78C1\u529B\u5FAE\u70B9\u5411\u91CF\u573A\uFF1A\u5728 Canvas \u4E0A\u6392\u5E03\u5747\u5300\u70B9\u9635\uFF0C\u6309\u5404\u70B9\u5230\u6307\u9488\u7684\u9AD8\u65AF\u8870\u51CF\u8DDD\u79BB\u6CBF\u5355\u4F4D\u5411\u91CF\u8F7B\u67D4\u5916\u63A8\uFF0C\u540C\u6B65\u5E73\u6ED1\u653E\u5927\u70B9\u534A\u5F84\u5E76\u8FC7\u6E21\u81F3\u5929\u84DD\u9AD8\u4EAE\u8272\u3002",
      code: `const g = Math.exp(-Math.pow(dist / 118, 2));
const x = bx + (dx / dist) * g * 20;
const r = lerp(2.2, 6.2, g);`
    },
    // ===================== 6.0 ACOUSTIC, DATA & EDITORIAL MOTION (6) =====================
    {
      id: "6.1",
      edition: "6.0",
      theme: "white",
      title: "Organic Harmonic Voice Wave",
      subtitle: "Three layered sine strands tapered smoothly to zero at edges via sin(u\u03C0)^1.85.",
      curve: "Multi-harmonic + edge window",
      duration: "realtime 60fps",
      promptEn: "Draw a calm acoustic voice wave using 3 layered translucent sine strands with distinct phase speeds multiplied by a sin(u\u03C0)^1.85 edge envelope so both ends rest cleanly at zero amplitude.",
      promptZh: "\u6709\u673A\u591A\u9891\u8C10\u6CE2\u58F0\u6CE2\uFF1A\u7528 3 \u6761\u53E0\u52A0\u534A\u900F\u660E\u6B63\u5F26\u6CE2\u4E58\u4EE5 sin(u\u03C0)^1.85 \u8FB9\u7F18\u7A97\u51FD\u6570\uFF0C\u8BA9\u58F0\u6CE2\u4E24\u7AEF\u67D4\u987A\u5F52\u96F6\u60AC\u6D6E\u5728\u7559\u767D\u4E2D\uFF0C\u968F\u591A\u9891\u76F8\u4F4D\u8F7B\u8F7B\u547C\u5438\u6D8C\u52A8\u3002",
      code: `const win = Math.pow(Math.sin(u * Math.PI), 1.85);
const y = cy + Math.sin(u * Math.PI * 2 * freq - phase) * amp * win;`
    },
    {
      id: "6.2",
      edition: "6.0",
      theme: "dark",
      title: "Crosshair Sparkline Scrub",
      subtitle: "Hairline vertical scrubber and floating tabular pill glide seamlessly along spline.",
      curve: "Interpolated spline snap",
      duration: "realtime",
      promptEn: "Add stock-grade sparkline scrubbing: lock a dashed vertical hairline, glowing point, and floating tabular-nums readout pill directly onto the spline coordinate via smooth linear interpolation between adjacent samples.",
      promptZh: "\u66F2\u7EBF\u51C6\u661F\u5B9E\u65F6\u62D6\u52A8\uFF1A\u53C2\u8003\u82F9\u679C\u80A1\u5E02\uFF0C\u5782\u76F4\u865A\u7EBF\u51C6\u661F\u3001\u53D1\u5149\u5706\u70B9\u4E0E\u9876\u90E8\u7B49\u5BBD\u4EF7\u683C\u80F6\u56CA\u901A\u8FC7\u76F8\u90BB\u91C7\u6837\u70B9\u7EBF\u6027\u63D2\u503C\u6B7B\u6B7B\u5438\u9644\u5728\u66F2\u7EBF\u4E0A\u987A\u6ED1\u79FB\u52A8\u3002",
      code: `const px = lerp(pts[i0].x, pts[i1].x, frac);
const py = lerp(pts[i0].y, pts[i1].y, frac);
pill.textContent = '$' + lerp(pts[i0].v, pts[i1].v, frac).toFixed(2);`
    },
    {
      id: "6.3",
      edition: "6.0",
      theme: "dark",
      title: "Kinetic Text Scramble Decode",
      subtitle: "Fixed-width monospace cells resolve left-to-right through a sky-blue flash.",
      curve: "Sequential glyph lock",
      duration: "950ms decode",
      promptEn: "Decode headlines in fixed-width monospace character spans so layout never shifts horizontally. Resolve characters sequentially left-to-right from faint glyphs through a brief accent flash into crisp white targets.",
      promptZh: "\u7B49\u5BBD\u5B57\u7B26\u89E3\u7801\u77E9\u9635\uFF1A\u7ED9\u6BCF\u4E2A\u5B57\u7B26\u9501\u6B7B\u7B49\u5BBD\u5BB9\u5668\u9632\u6A2A\u5411\u6296\u52A8\uFF0C\u4ECE\u5DE6\u5230\u53F3\u4F9D\u6B21\u628A\u6D45\u7070\u968F\u673A\u5B57\u7B26\u7ECF\u8FC7\u4E00\u62B9\u5929\u84DD\u5FAE\u95EA\u5B9A\u683C\u4E3A\u6E05\u6670\u76EE\u6807\u8BCD\u7EC4\u3002",
      code: `if (progress >= (i + 1) / len) span.textContent = target[i];
else span.textContent = GLYPHS[(tick + i * 7) % GLYPHS.length];`
    },
    {
      id: "6.4",
      edition: "6.0",
      theme: "dark",
      title: "Concentric Activity Rings",
      subtitle: "Three rounded-cap progress arcs fill smoothly with staggered easing and live readout.",
      curve: "cubic-bezier(.32, .72, 0, 1)",
      duration: "staggered arc fill",
      promptEn: 'Animate concentric SVG progress rings via stroke-dashoffset with stroke-linecap="round", subtle stagger between inner and outer rings, and a centered tabular-nums percentage counter.',
      promptZh: "\u540C\u5FC3\u6D3B\u52A8\u5706\u73AF\u8FDB\u5EA6\uFF1A\u4E09\u5C42\u5706\u89D2\u7AEF\u70B9 SVG \u8FDB\u5EA6\u5F27\u7528 stroke-dashoffset \u914D\u5408\u8F7B\u5FAE\u76F8\u4F4D\u4EA4\u9519\u5F39\u6027\u586B\u5145\uFF0C\u4E2D\u592E\u540C\u6B65\u5237\u65B0\u7B49\u5BBD\u767E\u5206\u6BD4\u6570\u5B57\u3002",
      code: `ring.setAttribute('stroke-dasharray', circ);
ring.setAttribute('stroke-dashoffset', circ * (1 - progress));`
    },
    {
      id: "6.5",
      edition: "6.0",
      theme: "white",
      title: "Spring Ink Calligraphic Stroke",
      subtitle: "Organic SVG curve draws effortlessly behind a living cerulean nib dot.",
      curve: "getPointAtLength() tracking",
      duration: "2350ms draw",
      promptEn: "Reveal hand-drawn vector paths via stroke-dashoffset over a subtle architectural ghost line, tracking a living accent nib dot continuously at path.getPointAtLength(totalLength * progress).",
      promptZh: "\u58A8\u6C34\u7B14\u950B\u8DEF\u5F84\u7ED8\u5236\uFF1A\u5E95\u5C42\u94FA\u6781\u6DE1\u53C2\u8003\u7EBF\uFF0C\u524D\u666F\u58A8\u7EBF\u7528 stroke-dashoffset \u4E00\u6C14\u5475\u6210\u7ED8\u51FA\uFF0C\u540C\u65F6\u7528 getPointAtLength \u8BA9\u5929\u84DD\u7B14\u5C16\u5706\u70B9\u5B9E\u65F6\u9886\u8DD1\u8DEF\u5F84\u672B\u7AEF\u3002",
      code: `path.setAttribute('stroke-dashoffset', len * (1 - p));
const pt = path.getPointAtLength(len * p);
nib.setAttribute('cx', pt.x); nib.setAttribute('cy', pt.y);`
    },
    {
      id: "6.6",
      edition: "6.0",
      theme: "dark",
      title: "Live Waveform Audio Scrubber",
      subtitle: "Glowing playhead flips 46 bars from charcoal to white with local resonance.",
      curve: "Gaussian local resonance",
      duration: "realtime",
      promptEn: "Build an audio waveform scrubber where played bars shift smoothly from muted charcoal to crisp white behind a glowing playhead needle, adding gentle local Gaussian height resonance right under the active playhead.",
      promptZh: "\u5B9E\u65F6\u97F3\u9891\u6CE2\u5F62\u8FDB\u5EA6\u6761\uFF1A\u53D1\u5149\u64AD\u653E\u9488\u5212\u8FC7 46 \u6839\u97F3\u8F68\u7AD6\u6761\u65F6\uFF0C\u5DF2\u64AD\u90E8\u5206\u7531\u6DF1\u7070\u7FFB\u4E3A\u7EAF\u767D\uFF0C\u9488\u4E0B 26px \u8303\u56F4\u5185\u7684\u7AD6\u6761\u6309\u9AD8\u65AF\u8870\u51CF\u53E0\u52A0\u5FAE\u5C0F\u5171\u632F\u547C\u5438\u3002",
      code: `const near = Math.exp(-Math.pow((barX - headX) / 26, 2));
bar.style.height = baseH * (1 + near * 0.24 * Math.sin(t * 6 + i)) + 'px';`
    },
    // ===================== 7.0 PRO DESKTOP & CANVAS WORKFLOWS (6) =====================
    {
      id: "7.1",
      edition: "7.0",
      theme: "white",
      title: "Command Palette Breadcrumb Drill",
      subtitle: "Sub-action navigation grows header breadcrumb while container height breathes.",
      curve: "cubic-bezier(.32, .72, 0, 1)",
      duration: "420ms drill",
      promptEn: "Keep command-palette sub-menus inside one persistent container: smoothly grow a header breadcrumb pill while adapting container height and sliding outgoing/incoming lists directionally with anti-ghosting fade windows.",
      promptZh: "\u547D\u4EE4\u9762\u677F\u9762\u5305\u5C51\u94BB\u53D6\uFF1A\u70B9\u8FDB\u5B50\u83DC\u5355\u7EDD\u4E0D\u91CD\u5F39\u65B0\u6846\uFF0C\u9876\u90E8\u5E73\u6ED1\u957F\u51FA\u5C0F\u9762\u5305\u5C51\u6807\u7B7E\uFF0C\u5BB9\u5668\u9AD8\u5EA6\u81EA\u52A8\u547C\u5438\u4F38\u7F29\uFF0C\u65E7\u5217\u8868\u524D 34% \u5DE6\u9000\u3001\u65B0\u5217\u8868\u8FC7 44% \u53F3\u8FDB\u3002",
      code: `viewport.style.height = lerp(160, 112, p) + 'px';
crumb.style.maxWidth = (p * 86) + 'px';`
    },
    {
      id: "7.2",
      edition: "7.0",
      theme: "dark",
      title: "Safe-Triangle Submenu Intent",
      subtitle: "Dynamic geometric tolerance triangle prevents accidental submenu close on diagonal move.",
      curve: "Point-in-triangle geometry",
      duration: "realtime",
      promptEn: "Implement macOS/Radix safe-triangle hover intent for nested menus: build a triangle from the pointer origin to the submenu top-left and bottom-left corners, keeping the submenu open while moving diagonally inside it.",
      promptZh: "\u5B50\u83DC\u5355\u5B89\u5168\u4E09\u89D2\u9632\u8BEF\u89E6\uFF1A\u4EE5\u6307\u9488\u8D77\u70B9\u4E0E\u5B50\u83DC\u5355\u5DE6\u4E0A/\u5DE6\u4E0B\u89D2\u6784\u6210\u52A8\u6001\u5B89\u5168\u4E09\u89D2\uFF0C\u9F20\u6807\u659C\u7740\u6ED1\u5411\u5B50\u83DC\u5355\u4E2D\u9014\u64E6\u8FC7\u90BB\u884C\u65F6\u4FDD\u6301\u5B50\u83DC\u5355\u7A33\u7A33\u4E0D\u5173\u3002",
      code: `/* Keep submenu open while pointer moves toward submenu corners */
const inSafeZone = pointInTriangle(cursor, prevCursor, subTopLeft, subBottomLeft);`
    },
    {
      id: "7.3",
      edition: "7.0",
      theme: "dark",
      title: "Snap-to-Grid Alignment Guides",
      subtitle: "Hairline cerulean guides and exact pixel distance pill snap into view on lock.",
      curve: "Magnetic edge snap",
      duration: "realtime",
      promptEn: "On canvas drag, snap moving blocks onto sibling edges or centers within an 8px threshold and fade in crisp 1.5px accent alignment guides plus a compact pixel-distance pill only while snapped.",
      promptZh: "\u753B\u5E03\u78C1\u5438\u5BF9\u9F50\u53C2\u8003\u7EBF\uFF1A\u62D6\u52A8\u7EC4\u4EF6\u9760\u8FD1\u5144\u5F1F\u5143\u7D20 8px \u5185\u81EA\u52A8\u5438\u9644\u5BF9\u9F50\uFF0C\u4EC5\u5728\u5BF9\u9F50\u9501\u5B9A\u65F6\u6DE1\u5165 1.5px \u8F85\u52A9\u5BF9\u9F50\u7EBF\u4E0E\u7CBE\u786E\u50CF\u7D20\u95F4\u8DDD\u80F6\u56CA\u3002",
      code: `const locked = Math.abs(dragY - anchorY) < 8;
guideLine.style.opacity = locked ? '1' : '0';`
    },
    {
      id: "7.4",
      edition: "7.0",
      theme: "white",
      title: "Elastic Pull-to-Refresh Droplet",
      subtitle: "Liquid droplet stretches from top edge until snap threshold turns into spinner.",
      curve: "SVG goo tether + spring",
      duration: "realtime",
      promptEn: "Stretch a top-edge liquid droplet tether via SVG goo filter as the user pulls down to refresh; past the release threshold, cleanly detach into a rotating spinner ring and spring the list smoothly back.",
      promptZh: "\u6DB2\u6EF4\u5F20\u529B\u4E0B\u62C9\u5237\u65B0\uFF1A\u5217\u8868\u4E0B\u62C9\u65F6\u9876\u90E8\u9ED1\u70B9\u7528 SVG \u7C98\u8FDE\u6EE4\u955C\u5E26\u8868\u9762\u5F20\u529B\u62C9\u4F38\uFF0C\u8D8A\u8FC7\u91CA\u653E\u9608\u503C\u5E72\u8106\u62C9\u65AD\u8F6C\u4E3A\u72EC\u7ACB\u65CB\u8F6C\u52A0\u8F7D\u73AF\uFF0C\u5B8C\u6210\u540E\u5F39\u6027\u56DE\u4F4D\u3002",
      code: `if (pull < threshold) renderGooDroplet(pull);
else detachToSpinnerAndRefresh();`
    },
    {
      id: "7.5",
      edition: "7.0",
      theme: "white",
      title: "Multi-Select Marquee Lasso",
      subtitle: "Translucent selection box highlights intersecting cards live with checkmark pops.",
      curve: "Live AABB intersection",
      duration: "realtime",
      promptEn: "Render a translucent accent selection marquee from drag origin to pointer; evaluate axis-aligned bounding-box intersection every frame to highlight touched items and spring-pop selection checkmarks.",
      promptZh: "\u6846\u9009\u5957\u7D22\u5B9E\u65F6\u591A\u9009\uFF1A\u7ED8\u5236\u534A\u900F\u660E\u4E3B\u9898\u8272\u6846\u9009\u77E9\u5F62\uFF0C\u6BCF\u5E27\u505A\u77E9\u5F62\u76F8\u4EA4\u68C0\u6D4B\uFF0C\u5B9E\u65F6\u70B9\u4EAE\u88AB\u89E6\u78B0\u5361\u7247\u7684\u8FB9\u6846\u5E76\u5F39\u7C27\u5F39\u51FA\u9009\u4E2D\u5BF9\u52FE\u3002",
      code: `const hit = !(r.right < x0 || r.left > x1 || r.bottom < y0 || r.top > y1);`
    },
    {
      id: "7.6",
      edition: "7.0",
      theme: "dark",
      title: "Resizable Split-Pane Divider",
      subtitle: "Glowing grip pill tracks drag smoothly while adjacent panes reflow without jitter.",
      curve: "Zero-transition live flex",
      duration: "realtime",
      promptEn: "Widen a 2px split-pane hairline into a luminous focus grip pill on hover/drag and update pane width directly with zero CSS width transition so resizing feels 1:1 instantaneous.",
      promptZh: "\u6D41\u4F53\u5206\u680F\u62D6\u62FD\u5207\u5272\uFF1A\u60AC\u505C\u6216\u62D6\u62FD\u65F6\u4E2D\u7EBF\u4EAE\u6210\u4E3B\u9898\u8272\u63E1\u67C4\u80F6\u56CA\uFF0C\u76F4\u63A5 1:1 \u66F4\u65B0\u5DE6\u53F3\u680F\u5BBD\u5E76\u7981\u6B62\u7ED9\u7A97\u53E3\u7F29\u653E\u52A0\u8FC7\u6E21\u5EF6\u8FDF\uFF0C\u4FDD\u6301\u8DDF\u624B\u96F6\u7C98\u6EDE\u3002",
      code: `leftPane.style.width = clamp(pointerX - winLeft, 130, 320) + 'px';`
    },
    // ===================== 8.0 HARDWARE TACTILITY & FUTURE INTERFACES (6) =====================
    {
      id: "8.1",
      edition: "8.0",
      theme: "white",
      title: "Dieter Rams Physical Toggle",
      subtitle: "Recessed shadow trough, dimpled thumb spring snap, and glowing LED pinhole.",
      curve: "cubic-bezier(.20, 1.22, .34, 1)",
      duration: "420ms snap",
      promptEn: "Craft a Dieter Rams / Braun tactile switch using layered inset trough shadows, a convex dimpled thumb sliding with subtle spring overshoot, and an adjacent recessed pinhole LED illuminating past midpoint.",
      promptZh: "\u535A\u6717\u5B9E\u4F53\u62E8\u52A8\u5F00\u5173\uFF1A\u7528\u591A\u5C42 inset \u5185\u9634\u5F71\u505A\u51F9\u9677\u6ED1\u69FD\uFF0C\u5E26\u5FAE\u51F9\u6307\u6258\u7684\u5706\u94AE\u4EE5\u8F7B\u5FAE\u8FC7\u51B2\u5F39\u7C27\u6ED1\u5207\uFF0C\u8FC7\u534A\u77AC\u95F4\u8054\u52A8\u53F3\u4FA7\u5FAE\u578B\u7EFF\u706F\u70B9\u4EAE\u3002",
      code: `thumb.style.transform = \`translateX(\${easeSpring(u) * 92}px)\`;
led.style.boxShadow = on ? '0 0 14px rgba(16,185,129,.75)' : 'none';`
    },
    {
      id: "8.2",
      edition: "8.0",
      theme: "dark",
      title: "Nothing 17\xD717 Glyph LED Matrix",
      subtitle: "Circular recessed micro-LED diffuser matrix with dual-ring glass halation.",
      curve: "Canvas 17\xD717 radial mask",
      duration: "60fps bitmap",
      promptEn: "Render a circular 17x17 micro-LED matrix over a recessed matte bezel. Keep unlit LEDs at 6% subtle gray; draw lit LEDs with both a crisp bright core and a wider low-opacity glass diffuser halation ring.",
      promptZh: "Nothing 17\xD717 \u5706\u5F62\u70B9\u9635\u5C4F\uFF1A\u5728\u54D1\u5149\u51F9\u9677\u5706\u76D8\u5185\u6392\u5E03\u73AF\u5F62\u70B9\u9635\uFF0C\u672A\u70B9\u4EAE\u4FDD\u7559 6% \u5FAE\u5F31\u7070\u5E95\uFF0C\u70B9\u4EAE\u50CF\u7D20\u53E0\u4E00\u5C42\u5927\u534A\u5F84\u4F4E\u900F\u660E\u67D4\u5149\u6655\u6A21\u62DF\u73BB\u7483\u6F2B\u53CD\u5C04\u3002",
      code: `if (Math.hypot(gx, gy) <= 8.15) {
  drawHalo(x, y, 7.6, val * 0.25);
  drawCore(x, y, 4.1, val);
}`
    },
    {
      id: "8.3",
      edition: "8.0",
      theme: "white",
      title: "Mechanical Keycap Press Matrix",
      subtitle: "Sculpted obsidian keycaps depress 5.5px with shadow compression and backlit legends.",
      curve: "cubic-bezier(.32, .72, 0, 1)",
      duration: "180ms press",
      promptEn: "Seat sculpted keycaps inside dark wells: on press, translateY down 5.5px and scale(0.96), compress bottom drop shadow height, soften top bevel highlight, and softly illuminate the key legend with accent backlight.",
      promptZh: "\u673A\u68B0\u952E\u5E3D\u6309\u538B\u77E9\u9635\uFF1A\u96D5\u5851\u611F\u6DF1\u9ED1\u952E\u5E3D\u5750\u843D\u5728\u6697\u8272\u952E\u69FD\u91CC\uFF0C\u6309\u4E0B\u65F6 translateY \u4E0B\u6C89 5.5px\u3001scale 0.96\uFF0C\u540C\u6B65\u538B\u7F29\u5E95\u90E8\u9634\u5F71\u539A\u5EA6\u3001\u5F31\u5316\u9876\u8FB9\u9AD8\u5149\u5E76\u70B9\u4EAE\u514B\u5236\u80CC\u5149\u5B57\u7B26\u3002",
      code: `key.style.transform = \`translateY(\${press * 5.5}px) scale(\${1 - press * 0.04})\`;
key.style.color = press > 0.4 ? '#6EC4FF' : '#FAFAF8';`
    },
    {
      id: "8.4",
      edition: "8.0",
      theme: "dark",
      title: "Spring Detent Rotary Encoder",
      subtitle: "Matte aluminum knob snaps cleanly across 6 mechanical detents with spring overshoot.",
      curve: "cubic-bezier(.20, 1.22, .34, 1)",
      duration: "420ms per step",
      promptEn: "Build a Teenage Engineering-style segmented rotary encoder that snaps across discrete angular detents with subtle spring overshoot while illuminating active perimeter detent dots.",
      promptZh: "6 \u6863\u673A\u68B0\u963B\u5C3C\u65CB\u94AE\uFF1A\u53C2\u8003 Teenage Engineering\uFF0C\u54D1\u5149\u767D\u94DD\u65CB\u94AE\u5728 6 \u4E2A\u79BB\u6563\u89D2\u5EA6\u6863\u4F4D\u95F4\u5E26\u8F7B\u5FAE\u5F39\u7C27\u8FC7\u51B2\u7CBE\u51C6\u5361\u4F4D\uFF0C\u5916\u5708\u5BF9\u5E94\u6863\u4F4D\u5706\u70B9\u540C\u6B65\u70B9\u4EAE\u3002",
      code: `const deg = lerp(DETENTS[prev], DETENTS[step], easeSpring(u));
knob.style.transform = \`rotate(\${deg}deg)\`;`
    },
    {
      id: "8.5",
      edition: "8.0",
      theme: "white",
      title: "Braun Analog Inertia Gauge",
      subtitle: "Pivoted needle sweeps graduated semicircle with under-damped mechanical settle.",
      curve: "under-damped spring needle",
      duration: "1250ms sweep",
      promptEn: "Drive a pivoted analog needle across a 24-tick minimalist semicircle scale using an under-damped spring curve so fast target changes exhibit realistic subtle mechanical needle overshoot.",
      promptZh: "\u535A\u6717\u6A21\u62DF\u60EF\u6027\u4EEA\u8868\u76D8\uFF1A\u534A\u5706 24 \u6839\u7EC6\u5BC6\u523B\u5EA6\u4E0B\uFF0C\u9ED1\u8272\u6307\u9488\u7528\u6B20\u963B\u5C3C\u5F39\u7C27\u66F2\u7EBF\u9A71\u52A8\u65CB\u8F6C\u89D2\uFF0C\u6570\u503C\u9AA4\u53D8\u65F6\u5448\u73B0\u771F\u5B9E\u673A\u68B0\u8868\u9488\u7684\u5FAE\u5F31\u60EF\u6027\u56DE\u7A33\u3002",
      code: `const deg = lerp(-80, 80, easeSpring(u));
needle.style.transform = \`rotate(\${deg}deg)\`;`
    },
    {
      id: "8.6",
      edition: "8.0",
      theme: "dark",
      title: "Biometric Aperture Lock Morph",
      subtitle: "Rounded scanner frame morphs into circular ring and draws emerald verified check.",
      curve: "rx 34\u219268 + stroke-dashoffset",
      duration: "700ms morph",
      promptEn: "Morph a rounded-square biometric scanner frame smoothly into a circle (rx 34\u219268) after a gentle scan beam sweep, fill an outer verification ring, and draw an emerald checkmark via stroke-dashoffset.",
      promptZh: "\u751F\u7269\u8BC6\u522B\u5149\u5708\u9501\u5B9A\uFF1A\u5148\u5728\u5706\u89D2\u65B9\u6846\u5185\u626B\u8FC7\u6781\u7B80\u8BC6\u522B\u5149\u675F\uFF0C\u9A8C\u8BC1\u77AC\u95F4\u628A rx \u5E73\u6ED1\u8FC7\u6E21\u4E3A\u6B63\u5706\u5E76\u586B\u6EE1\u5916\u5708\u8FDB\u5EA6\u73AF\uFF0C\u6700\u540E\u7528 stroke-dashoffset \u4E00\u7B14\u753B\u51FA\u7EFF\u8272\u5BF9\u52FE\u3002",
      code: `frame.setAttribute('rx', lerp(34, 68, morph));
check.setAttribute('stroke-dashoffset', checkLen * (1 - checkP));`
    }
  ];

  // continuity-craft-original/src/data/patterns-9.js
  var PATTERNS_9 = [
    {
      id: "9.1",
      edition: "9.0",
      title: "OpenAI Voice Fluid Orb",
      theme: "white",
      curve: "GLSL ES 3.00 fluid field + spring pull",
      duration: "realtime 60fps",
      promptEn: "Build an organic AI voice orb in WebGL2 instead of a static pulsing circle: layer 3 phase-shifted trigonometric fluid octaves inside a soft circular SDF mask, modulate internal cloud turbulence and radius breathing with live voice energy, and pull the specular core smoothly toward pointer input.",
      promptZh: "\u7528 WebGL2 \u5B9E\u73B0\u6709\u673A AI \u8BED\u97F3\u6DB2\u6001\u7403\u800C\u975E\u50F5\u786C\u7F29\u653E\u5706\uFF1A\u5728\u67D4\u548C\u5706\u5F62 SDF \u906E\u7F69\u5185\u53E0\u52A0\u4E09\u5C42\u76F8\u4F4D\u9519\u5F00\u7684\u6D41\u4F53\u6CE2\u7EB9\uFF0C\u8BA9\u4E91\u96FE\u6E4D\u6D41\u4E0E\u7403\u4F53\u547C\u5438\u968F\u5B9E\u65F6\u8BED\u97F3\u80FD\u91CF\u8D77\u4F0F\uFF0C\u5E76\u5411\u6307\u9488\u65B9\u5411\u5E73\u6ED1\u7275\u5F15\u9AD8\u5149\u5185\u6838\u3002",
      code: `/* GLSL ES 3.00 \u2014 layered fluid cloud inside circular SDF */
float d = length(p) - (0.40 + 0.03 * u_energy);
float f = sin(p.x*5.2 + u_t*1.9) * cos(p.y*4.8 - u_t*1.4)
        + 0.5 * sin((p.x - p.y)*7.5 + u_t*2.6);
vec3 col = mix(vec3(0.08,0.42,0.96), vec3(0.76,0.92,1.0), 0.5 + 0.45*f);
fragColor = vec4(mix(bg, col, smoothstep(0.012, -0.012, d)), 1.0);`
    },
    {
      id: "9.2",
      edition: "9.0",
      title: "Thinking Trace Seamless Fold",
      theme: "white",
      curve: "cubic-bezier(.32, .72, 0, 1)",
      duration: "460ms fold \xB7 zero jump",
      promptEn: 'Design an AI reasoning trace accordion that never snaps layout: sweep a low-contrast specular shimmer across "Thinking..." while streaming stepped thoughts inside a clipped container, then collapse height smoothly to a compact summary pill as the final answer fades in below.',
      promptZh: "\u8BBE\u8BA1\u96F6\u8DF3\u52A8\u7684 AI \u601D\u7EF4\u94FE\u6298\u53E0\u6761\uFF1A\u601D\u8003\u9636\u6BB5\u5728\u6807\u9898\u4E0A\u626B\u8FC7\u4F4E\u5BF9\u6BD4\u5EA6\u6D41\u5149\u5E76\u9010\u6761\u6ED1\u5165\u63A8\u7406\u6B65\u9AA4\uFF0C\u5B8C\u6210\u540E\u5E73\u6ED1\u6536\u5408\u4E3A\u5355\u884C\u8017\u65F6\u6458\u8981\u80F6\u56CA\uFF0C\u540C\u65F6\u4E0B\u65B9\u6B63\u6587\u67D4\u987A\u663E\u5F71\uFF0C\u7EDD\u4E0D\u89E6\u53D1\u7A81\u7136\u8DF3\u5C4F\u3002",
      code: `/* Zero-jump collapsible reasoning tray */
.trace-body {
  display: grid;
  grid-template-rows: var(--open, 1fr);
  transition: grid-template-rows 460ms cubic-bezier(.32,.72,0,1),
              opacity 280ms ease;
}`
    },
    {
      id: "9.3",
      edition: "9.0",
      title: "Artifact Canvas FLIP Split",
      theme: "white",
      curve: "cubic-bezier(.32, .72, 0, 1)",
      duration: "520ms split morph",
      promptEn: "Transition from an inline AI chat artifact card to a side-by-side workspace using FLIP continuity: compress the chat column smoothly to 42% while expanding the clicked preview card directly into the right-hand editable Canvas panel with shared header and live code/preview chrome.",
      promptZh: "\u7528 FLIP \u7A7A\u95F4\u8FDE\u7EED\u6027\u5B9E\u73B0\u5BF9\u8BDD\u5361\u7247\u5230\u53F3\u4FA7 Artifact \u753B\u5E03\u7684\u63A8\u5F00\u8F6C\u573A\uFF1A\u5DE6\u4FA7\u5BF9\u8BDD\u680F\u5E73\u6ED1\u6536\u7A84\u81F3 42%\uFF0C\u6C14\u6CE1\u4E2D\u7684\u9884\u89C8\u5361\u76F4\u63A5\u8FDE\u7EED\u5F62\u53D8\u5C55\u5F00\u4E3A\u53F3\u4FA7\u53EF\u7F16\u8F91\u753B\u5E03\uFF0C\u5171\u4EAB\u6807\u9898\u680F\u4E14\u96F6\u95EA\u70C1\u91CD\u7ED8\u3002",
      code: `/* Shared-card expansion from chat bubble to split Canvas */
const p = easeApple(progress);
chatPane.style.width = lerp(420, 184, p) + 'px';
artifact.style.transform = \`translate(\${lerp(42,216,p)}px, \${lerp(136,24,p)}px)\`;
artifact.style.width = lerp(220, 292, p) + 'px';
artifact.style.height = lerp(96, 260, p) + 'px';`
    },
    {
      id: "9.4",
      edition: "9.0",
      title: "Cursor Inline Diff Stream",
      theme: "dark",
      curve: "cubic-bezier(.32, .72, 0, 1)",
      duration: "380ms stream + accept",
      promptEn: "Animate AI inline code diffs with tactile clarity: dim removed lines in translucent crimson, sweep newly proposed emerald lines left-to-right with a soft scan highlight, and collapse deleted lines smoothly when Accept \u2318\u23CE triggers so surrounding code never jumps.",
      promptZh: "\u8BA9 AI \u884C\u5185\u4EE3\u7801 Diff \u517C\u5177\u6E05\u6670\u5EA6\u4E0E\u987A\u6ED1\u611F\uFF1A\u5F85\u5220\u9664\u884C\u67D4\u6697\u4E3A\u534A\u900F\u660E\u7329\u7EA2\uFF0C\u65B0\u589E\u4EE3\u7801\u4EE5\u7FE1\u7FE0\u7EFF\u5FAE\u5149\u81EA\u5DE6\u5411\u53F3\u6D41\u5F0F\u5237\u5165\uFF0C\u70B9\u51FB Accept \u2318\u23CE \u65F6\u5E73\u6ED1\u6536\u5408\u65E7\u884C\u5E76\u6D88\u9690\u9AD8\u4EAE\uFF0C\u5468\u8FB9\u4EE3\u7801\u96F6\u8DF3\u52A8\u3002",
      code: `/* Inline diff sweep & smooth deletion collapse */
addedLine.style.clipPath = \`inset(0 \${(1 - sweep)*100}% 0 0)\`;
removedLine.style.maxHeight = lerp(28, 0, acceptP) + 'px';
removedLine.style.opacity = String(1 - acceptP * 1.4);`
    },
    {
      id: "9.5",
      edition: "9.0",
      title: "Multi-Agent Swarm Topology",
      theme: "dark",
      curve: "cubic B\xE9zier + phase-locked pulses",
      duration: "6.0s dispatch \u2192 converge",
      promptEn: "Visualize multi-agent orchestration as a living calm graph: dispatch luminous token packets from a Coordinator node along horizontal cubic B\xE9zier splines to parallel Specialist agents, fill their radial progress rings smoothly, and converge synthesized outputs into a verified Shipped node.",
      promptZh: "\u5C06\u591A\u667A\u80FD\u4F53\u534F\u4F5C\u53EF\u89C6\u5316\u4E3A\u514B\u5236\u800C\u9C9C\u6D3B\u7684\u62D3\u6251\u6D41\uFF1A\u4E3B\u534F\u8C03\u8282\u70B9\u6CBF\u5E73\u6ED1\u4E09\u6B21\u8D1D\u585E\u5C14\u8DEF\u5F84\u5E76\u884C\u6D3E\u53D1\u53D1\u5149\u4EFB\u52A1\u5305\u7ED9 3 \u4F4D\u4E13\u804C Agent\uFF0C\u9A71\u52A8\u5404\u81EA\u5706\u73AF\u8FDB\u5EA6\u6761\u67D4\u987A\u586B\u6EE1\uFF0C\u6700\u540E\u6C47\u805A\u5F52\u6D41\u81F3\u300CShipped \u2713\u300D\u5B8C\u6210\u8282\u70B9\u3002",
      code: `/* Dispatch \u2192 parallel rings \u2192 converge along cubic splines */
const [px, py] = cubicPoint(u, x0, y0, x0 + dx, y0, x1 - dx, y1, x1, y1);
ring.style.strokeDashoffset = circum * (1 - workerProgress);
packet.setAttribute('opacity', Math.sin(u * Math.PI));`
    },
    {
      id: "9.6",
      edition: "9.0",
      title: "Generative UI Tool-Call Morph",
      theme: "white",
      curve: "cubic-bezier(.22, 1.14, .36, 1)",
      duration: "500ms pill \u2192 widget",
      promptEn: 'Morph an AI tool-call pill (e.g. get_forecast("Tokyo")) seamlessly into a rich Generative UI widget card in place: expand width, height, and border-radius smoothly with spring easing, cross-fade out the monospace tool badge inside the first 30%, and reveal the live interactive card past 50%.',
      promptZh: '\u8BA9 AI \u5DE5\u5177\u8C03\u7528\u80F6\u56CA\uFF08\u5982 get_forecast("Tokyo")\uFF09\u5728\u539F\u5730\u65E0\u7F1D\u53D8\u5F62\u4E3A\u5BCC\u4EA4\u4E92 Generative UI \u5361\u7247\uFF1A\u7528\u5F39\u7C27\u66F2\u7EBF\u5E73\u6ED1\u5C55\u5F00\u5BBD\u9AD8\u4E0E\u5706\u89D2\uFF0C\u524D 30% \u6DE1\u51FA\u7B49\u5BBD\u5DE5\u5177\u6807\u7B7E\uFF0C\u8FC7 50% \u67D4\u987A\u6D6E\u73B0\u5B9E\u65F6\u7EC4\u4EF6\u5185\u5BB9\u3002',
      code: `/* In-place pill \u2192 Generative UI widget morph */
const p = easeSpring(progress);
box.style.width = lerp(228, 396, p) + 'px';
box.style.height = lerp(42, 186, p) + 'px';
pillLabel.style.opacity = clamp(1 - p * 3.2, 0, 1);
widgetBody.style.opacity = smoothstep(0.45, 0.92, p);`
    }
  ];

  // continuity-craft-original/src/data/catalog.js
  var CHAPTERS = [
    {
      num: "01",
      id: "1.0",
      title: "Spatial Continuity",
      titleZh: "\u7A7A\u95F4\u8FDE\u7EED\u6027",
      thesis: "Elements never teleport \u2014 they morph, travel, and remember their geometric origin.",
      thesisZh: "\u5143\u7D20\u7EDD\u4E0D\u77AC\u79FB\u95EA\u73B0\uFF0C\u800C\u662F\u6CBF\u51E0\u4F55\u8DEF\u5F84\u5EF6\u7EED\u53D8\u5F62\u5E76\u8BB0\u4F4F\u51FA\u53D1\u4F4D\u7F6E\u3002"
    },
    {
      num: "02",
      id: "2.0",
      title: "State Continuity",
      titleZh: "\u72B6\u6001\u8FDE\u7EED\u6027",
      thesis: "Containers breathe across sizes and keep loading, confirmation, and streaming calm in place.",
      thesisZh: "\u5BB9\u5668\u5728\u5C3A\u5BF8\u53D8\u5316\u95F4\u5E73\u6ED1\u547C\u5438\uFF0C\u628A\u52A0\u8F7D\u3001\u786E\u8BA4\u4E0E\u6D41\u5F0F\u53CD\u9988\u7559\u5728\u539F\u5730\u95ED\u73AF\u3002"
    },
    {
      num: "03",
      id: "3.0",
      title: "Tactile Physics",
      titleZh: "\u89E6\u611F\u7269\u7406",
      thesis: "Spring velocity, magnetic pull, and surface resistance make glass feel physically alive.",
      thesisZh: "\u7528\u901F\u5EA6\u503E\u659C\u3001\u78C1\u5438\u7275\u5F15\u4E0E\u5F39\u6027\u963B\u5C3C\uFF0C\u8BA9\u5C4F\u5E55\u4EA4\u4E92\u62E5\u6709\u771F\u5B9E\u7269\u7406\u624B\u611F\u3002"
    },
    {
      num: "04",
      id: "4.0",
      title: "Precision Instruments",
      titleZh: "\u7CBE\u5BC6\u4EEA\u8868",
      thesis: "Vernier scales, mechanical flaps, and tactile dials calibrated to industrial tolerances.",
      thesisZh: "\u628A\u6E38\u6807\u5361\u5C3A\u3001\u673A\u68B0\u7FFB\u9875\u4E0E\u7CBE\u5BC6\u523B\u5EA6\u76D8\u5F15\u5165\u754C\u9762\u5FAE\u4EA4\u4E92\u3002"
    },
    {
      num: "05",
      id: "5.0",
      title: "Real-Time Optics",
      titleZh: "\u5B9E\u65F6\u5149\u5B66",
      thesis: "True WebGL2 convex SDF refraction, chromatic dispersion, fluted glass, and depth parallax.",
      thesisZh: "\u4EE5\u771F\u5B9E WebGL2 \u51F8\u900F\u955C\u6298\u5C04\u3001\u8272\u6563\u3001\u957F\u8679\u73BB\u7483\u4E0E\u7A7A\u95F4\u666F\u6DF1\u53D6\u4EE3\u5EC9\u4EF7\u5047\u6BDB\u73BB\u7483\u3002"
    },
    {
      num: "06",
      id: "6.0",
      title: "Acoustic & Data",
      titleZh: "\u58F0\u5B66\u4E0E\u6570\u636E\u7F16\u6392",
      thesis: "Harmonic ribbons, scrubbed sparklines, and kinetic typography tuned to human cadence.",
      thesisZh: "\u8C10\u6CE2\u58F0\u6D6A\u3001\u5341\u5B57\u51C6\u661F\u56FE\u8868\u4E0E\u97F3\u9891\u6CE2\u5F62\u6761\uFF0C\u8BA9\u6570\u636E\u4E0E\u58F0\u97F3\u4EE5\u81EA\u7136\u8282\u594F\u547C\u5438\u3002"
    },
    {
      num: "07",
      id: "7.0",
      title: "Desktop Workflows",
      titleZh: "\u684C\u9762\u7EA7\u5DE5\u4F5C\u6D41",
      thesis: "Power-user navigation, safe-triangle hover intent, marquee selection, and snap guides.",
      thesisZh: "\u547D\u4EE4\u9762\u677F\u4E0B\u94BB\u3001\u5B89\u5168\u4E09\u89D2\u9632\u8BEF\u89E6\u3001\u6846\u9009\u5957\u7D22\u4E0E\u78C1\u5438\u5BF9\u9F50\u7EBF\u7B49\u684C\u9762\u7EC6\u8282\u3002"
    },
    {
      num: "08",
      id: "8.0",
      title: "Hardware Metaphors",
      titleZh: "\u5DE5\u4E1A\u786C\u4EF6\u9690\u55BB",
      thesis: "Dieter Rams switches, Nothing LED matrices, and sculpted mechanical keycaps in pure code.",
      thesisZh: "\u7528\u7EAF\u4EE3\u7801\u91CD\u73B0\u535A\u6717\u5B9E\u4F53\u5F00\u5173\u3001Nothing \u70B9\u9635\u5706\u76D8\u4E0E\u673A\u68B0\u952E\u5E3D\u7684\u514B\u5236\u5DE5\u4E1A\u7F8E\u5B66\u3002"
    },
    {
      num: "09",
      id: "9.0",
      title: "AI Agent Native UI",
      titleZh: "AI Agent \u539F\u751F\u4EA4\u4E92",
      thesis: "Fluid voice orbs, zero-jump reasoning folds, Canvas FLIP splits, inline diffs, and swarm graphs.",
      thesisZh: "\u9762\u5411 2026 \u667A\u80FD\u4F53\u4EA7\u54C1\u7684\u6DB2\u6001\u8BED\u97F3\u7403\u3001\u601D\u7EF4\u94FE\u65E0\u7F1D\u6298\u53E0\u3001\u753B\u5E03\u63A8\u5F00\u3001\u6D41\u5F0F Diff \u4E0E\u591A\u667A\u80FD\u4F53\u62D3\u6251\u3002"
    }
  ];
  var TITLES_ZH = {
    "1.1": "\u5171\u4EAB\u5143\u7D20\u9875\u9762\u5BFC\u822A",
    "1.2": "\u5361\u7247\u5C55\u5F00\u4E0E\u4E0B\u62C9\u6536\u56DE",
    "1.3": "\u8FF7\u4F60\u6761\u666F\u6DF1\u5C55\u5F00",
    "1.4": "\u641C\u7D22\u680F\u4E0A\u6D6E\u4E0E\u7B5B\u9009",
    "1.5": "\u96F6\u91CD\u7ED8\u56FE\u8868\u5C55\u5F00",
    "1.6": "\u951A\u70B9\u83DC\u5355\u4E0E\u4EA4\u9519\u6D6E\u73B0",
    "1.7": "\u5F39\u6027\u5171\u4EAB\u6807\u7B7E\u80F6\u56CA",
    "1.8": "\u6B63\u4EA4 FLIP \u5E03\u5C40\u91CD\u6392",
    "2.1": "\u7075\u52A8\u5C9B\u81EA\u9002\u5E94\u5BB9\u5668",
    "2.2": "\u6309\u94AE\u539F\u5730\u53D8\u5F62\u95ED\u73AF",
    "2.3": "\u666F\u6DF1\u53E0\u653E\u901A\u77E5\u6808",
    "2.4": "\u7B49\u5BBD\u6EDA\u8F6E\u6570\u5B57\u8DF3\u52A8",
    "2.5": "\u514B\u5236\u611F AI \u6D41\u5F0F\u8F93\u51FA",
    "2.6": "\u540C\u6846\u65B9\u5411\u6027\u591A\u6B65\u62BD\u5C49",
    "3.1": "\u7C98\u5F39\u6027\u7075\u52A8\u5C9B\u5206\u88C2",
    "3.2": "\u901F\u5EA6\u503E\u659C\u5F39\u6027\u6ED1\u5757",
    "3.3": "\u78C1\u5438\u7275\u5F15\u6309\u94AE",
    "3.4": "\u9AD8\u65AF\u653E\u5927 Dock \u680F",
    "3.5": "\u5DE6\u6ED1\u5F20\u529B\u5438\u9644\u5F52\u6863",
    "3.6": "3D \u949B\u91D1\u9AD8\u5149\u503E\u659C\u5361",
    "4.1": "\u5149\u5B66\u6E38\u6807\u7CBE\u5BC6\u6807\u5C3A",
    "4.2": "\u673A\u68B0\u7FFB\u9875\u663E\u793A\u5C4F",
    "4.3": "3D \u5361\u724C\u6D17\u724C\u5806\u53E0",
    "4.4": "\u60AC\u6D6E\u9009\u533A\u5DE5\u5177\u6761",
    "4.5": "\u7CBE\u5BC6\u963B\u5C3C\u65CB\u8F6C\u62E8\u76D8",
    "4.6": "\u53EF\u53D8\u5B57\u91CD\u6CE2\u6D6A\u6392\u7248",
    "5.1": "WebGL2 \u6DB2\u6001\u73BB\u7483\u900F\u955C",
    "5.2": "\u957F\u8679\u7AD6\u7EB9\u73BB\u7483\u5E55\u5E03",
    "5.3": "\u8282\u70B9\u8FDE\u7EBF\u5F39\u6027\u8D1D\u585E\u5C14",
    "5.4": "7\xD77 \u50CF\u7D20\u5149\u5B66\u5438\u8272\u955C",
    "5.5": "VisionOS \u4E09\u5C42\u666F\u6DF1\u5361",
    "5.6": "\u78C1\u529B\u70B9\u9635\u77E2\u91CF\u573A",
    "6.1": "\u6709\u673A\u8C10\u6CE2\u8BED\u97F3\u58F0\u6D6A",
    "6.2": "\u5341\u5B57\u51C6\u661F\u6298\u7EBF\u56FE\u8868",
    "6.3": "\u52A8\u6001\u5B57\u5F62\u89E3\u7801\u5207\u6362",
    "6.4": "\u540C\u5FC3\u5706\u73AF\u8FDB\u5EA6\u4EEA\u8868",
    "6.5": "\u5F39\u7C27\u963B\u5C3C\u4E66\u6CD5\u58A8\u8FF9",
    "6.6": "\u5B9E\u65F6\u97F3\u9891\u6CE2\u5F62\u62D6\u62FD\u6761",
    "7.1": "\u547D\u4EE4\u9762\u677F\u9762\u5305\u5C51\u4E0B\u94BB",
    "7.2": "\u5B89\u5168\u4E09\u89D2\u5B50\u83DC\u5355\u9632\u8BEF\u89E6",
    "7.3": "\u78C1\u5438\u7F51\u683C\u4E0E\u95F4\u8DDD\u5BF9\u9F50\u7EBF",
    "7.4": "\u4E0B\u62C9\u5237\u65B0\u7C98\u5F39\u6027\u6C34\u6EF4",
    "7.5": "\u591A\u9009\u6846\u9009\u5957\u7D22\u5DE5\u5177",
    "7.6": "\u53EF\u62D6\u62FD\u5206\u5C4F\u8C03\u8282\u680F",
    "8.1": "\u535A\u6717\u7269\u7406\u62E8\u52A8\u5F00\u5173",
    "8.2": "Nothing 17\xD717 \u70B9\u9635\u5706\u76D8",
    "8.3": "\u673A\u68B0\u952E\u5E3D\u7ACB\u4F53\u6309\u538B\u77E9\u9635",
    "8.4": "\u78C1\u963B\u68D8\u8F6E\u65CB\u8F6C\u7F16\u7801\u5668",
    "8.5": "\u535A\u6717\u6A21\u62DF\u60EF\u6027\u6307\u9488\u8868",
    "8.6": "\u751F\u7269\u8BC6\u522B\u5149\u5708\u89E3\u9501",
    "9.1": "AI \u8BED\u97F3\u6DB2\u6001\u58F0\u7EB9\u7403",
    "9.2": "\u601D\u7EF4\u94FE\u65E0\u7F1D\u547C\u5438\u6298\u53E0",
    "9.3": "Artifact \u753B\u5E03 FLIP \u63A8\u5F00",
    "9.4": "Cursor \u6D41\u5F0F Diff \u4E0E\u91C7\u7EB3",
    "9.5": "\u591A\u667A\u80FD\u4F53\u5E76\u884C\u62D3\u6251\u8109\u51B2",
    "9.6": "\u5DE5\u5177\u8C03\u7528\u2192\u751F\u6210\u5F0F\u5361\u7247\u53D8\u5F62"
  };
  var PATTERNS = [...PATTERNS_1_4, ...PATTERNS_5_8, ...PATTERNS_9].map((p) => ({
    ...p,
    titleZh: TITLES_ZH[p.id] || ""
  }));
  function buildFullSkillPrompt(lang = "en") {
    const header = lang === "zh" ? "# UI \u8FDE\u7EED\u6027\u52A8\u6548\u4E0E\u53BB Demo \u5316\u89C6\u89C9\u89C4\u8303\uFF081.0\u20139.0 \xB7 \u5171 56 \u9879\uFF09\n\n\u6838\u5FC3\u94C1\u5F8B\uFF1A\n1. \u52A8\u6548\u8FDE\u7EED\u6027\uFF1A\u4EC5\u5728\u73B0\u6709\u4EE3\u7801\u5E93\u5185\u4F18\u5316\u72B6\u6001\u8FC7\u6E21\uFF0C\u4F18\u5148 GPU transform/opacity \u9632\u91CD\u6392\uFF1B\u65E7\u5185\u5BB9\u524D 30% \u6DE1\u51FA\u3001\u65B0\u5185\u5BB9\u8FC7 50% \u6DE1\u5165\u9632\u91CD\u5F71\uFF1B\u684C\u9762\u7AEF\u65F6\u957F\u53D6\u624B\u673A\u7AEF 2/3\uFF1B\u5168\u90E8\u652F\u6301\u4E2D\u9014\u6253\u65AD\uFF0Cprefers-reduced-motion \u4E0B\u7EDF\u4E00\u964D\u7EA7\u4E3A 150ms \u6DE1\u5165\u6DE1\u51FA\u3002\n2. \u62D2\u7EDD\u201C\u7070\u6846\u5957\u767D\u6846\u201D\u5EC9\u4EF7 Demo \u611F\uFF1A\u4E3B\u4F53\u9700\u843D\u5728\u6709\u660E\u786E\u60C5\u7EEA\u7684\u649E\u8272\u5E95\u5E55\u6216\u5BF9\u6BD4\u8272\u5E26\u4E0A\uFF08\u5982\u514B\u83B1\u56E0\u84DD\xD7\u6696\u5976\u6CB9\u3001\u6DF1\u58A8\u7EFF\xD7\u9178\u6027\u9752\u67E0\u3001\u9ED1\u66DC\u77F3\xD7\u6668\u66E6\u6D41\u5F69\uFF09\uFF0C\u6E10\u53D8\u663E\u5F0F\u4F7F\u7528 `in oklch` \u9632\u6B62\u4E2D\u95F4\u53D1\u7070\u3002\n3. \u8868\u9762\u7CBE\u4FEE\uFF1A\u4E25\u683C\u9075\u5FAA\u540C\u5FC3\u5706\u89D2\uFF08`\u5916\u5706\u89D2 = \u5185\u5706\u89D2 + padding`\uFF09\uFF0C\u7528\u591A\u5C42\u900F\u660E `box-shadow` \u5851\u9020\u7269\u7406\u60AC\u6D6E\u539A\u5EA6\u800C\u975E\u5EC9\u4EF7 1px \u7070\u7EBF\uFF0C\u56FE\u6807\u7B14\u89E6\u5339\u914D\u6587\u5B57\u5B57\u91CD\u3002\n\n" : "# UI Continuity Motion & Anti-Demo Surface Engineering Spec (1.0\u20139.0 \xB7 56 Patterns)\n\nCore Rules:\n1. Motion Continuity: Edit transitions inside the existing stack without bloat. Animate GPU-only transform/opacity, fade outgoing content within 25\u201335%, fade incoming content past 45\u201355%, shorten desktop durations to 2/3 of mobile, keep every transition interruptible mid-flight, and fall back to ~150ms fade under prefers-reduced-motion.\n2. Anti-Demo Visual Craft: Never float mid-size white boxes inside generic light-grey panels. Anchor hero surfaces on intentional museum color-blocking or one contrasting obsidian ground, and interpolate multi-hue gradients `in oklch` so transitions never turn muddy grey.\n3. Surface Precision: Enforce concentric radii (`outerRadius = innerRadius + padding`), use layered transparent `box-shadow` elevation instead of flat grey borders, and align optical geometry + tabular numerals.\n\n";
    const body = PATTERNS.map((p) => {
      const prompt = lang === "zh" ? p.promptZh : p.promptEn;
      return `## ${p.id} ${p.title}
${prompt}`;
    }).join("\n\n");
    return header + body;
  }
  function buildSkillMarkdown(lang = "en") {
    const frontmatter = `---
name: ui-continuity-craft
description: Audit and polish UI state transitions with spatial continuity, tactile physics, optical shaders, hardware feedback, and AI Agent native UI across Web, Electron, iOS, Android, and Flutter. Covers 56 production-verified patterns (Editions 1.0\u20139.0).
---

`;
    const workflow = lang === "zh" ? `## \u5DE5\u4F5C\u6D41\u7A0B
1. \u5148\u626B\u63CF\u5F53\u524D\u9879\u76EE\u91CC\u6240\u6709\u786C\u5207/\u95EA\u70C1\u7684\u72B6\u6001\u8DF3\u8F6C\uFF0C\u5217\u51FA Top 10 \u4F18\u5148\u6539\u9020\u70B9\u3002
2. \u6BCF\u6B21\u53EA\u843D\u5730\u7528\u6237\u9009\u5B9A\u7684 1\u20132 \u4E2A\u8FC7\u6E21\uFF0C\u7EDD\u4E0D\u5F15\u5165\u591A\u4F59\u52A8\u753B\u5E93\u3002
3. \u4E25\u683C\u9075\u5B88\u4E0B\u65B9\u7684 50 \u6761\u8FDE\u7EED\u6027\u6A21\u5F0F\u89C4\u8303\u4E0E\u7269\u7406\u7F13\u52A8\u53C2\u6570\u3002

` : `## Workflow
1. Scan the existing codebase for abrupt state cuts or layout jumps and propose a prioritized Top-10 audit.
2. Implement user-selected transitions incrementally using native APIs (FLIP, View Transitions, matchedGeometryEffect, WebGL2) without adding bloat.
3. Follow the 50 Continuity Craft specifications below.

`;
    return frontmatter + buildFullSkillPrompt(lang).replace("\n\n", "\n\n" + workflow);
  }
  var CLI_SNIPPETS = {
    antigravity: `# One-line Agent Skills CLI (Antigravity / Claude / Cursor / Codex)
npx skills add WoYun520/continuity-craft

# Or install downloaded SKILL.md manually into Antigravity
mkdir -p ~/.gemini/config/skills/ui-continuity-craft
mv ~/Downloads/SKILL.md ~/.gemini/config/skills/ui-continuity-craft/SKILL.md`,
    claude: `# Install into Claude Code global or project skills
mkdir -p ~/.claude/skills/ui-continuity-craft
mv ~/Downloads/SKILL.md ~/.claude/skills/ui-continuity-craft/SKILL.md`,
    cursor: `# Install as a Cursor Rule (.cursor/rules)
mkdir -p .cursor/rules
mv ~/Downloads/SKILL.md .cursor/rules/ui-continuity-craft.mdc`
  };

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
  function createScaledStage(container) {
    container.innerHTML = "";
    const inner = document.createElement("div");
    inner.style.cssText = `position:relative;width:${STAGE_W}px;height:${STAGE_H}px;display:flex;align-items:center;justify-content:center;overflow:hidden;flex-shrink:0;transform-origin:center center;`;
    container.appendChild(inner);
    const fit = () => {
      const r = container.getBoundingClientRect();
      if (r.width > 10 && r.height > 10) {
        const sc = Math.min(r.width / STAGE_W, r.height / STAGE_H);
        inner.style.transform = `scale(${sc.toFixed(4)})`;
      }
    };
    const ro = new ResizeObserver(fit);
    ro.observe(container);
    fit();
    return { inner, destroy: () => ro.disconnect() };
  }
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
      <div style="width:560px;height:350px;background:radial-gradient(circle at 22% 18%,#1E50E8 0%,#002FA7 52%,#071542 100%);display:flex;align-items:center;justify-content:center">
      <div style="position:relative;width:430px;height:270px;border-radius:22px;background:#FBF9F4;box-shadow:0 0 0 1px rgba(255,255,255,.18),0 28px 60px -18px rgba(0,12,48,.58);overflow:hidden">
        <div class="d-list" style="position:absolute;inset:0;padding:18px;display:flex;flex-direction:column;gap:10px">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:2px">
            <span style="font-size:17px;font-weight:700;color:#0D0D0F;letter-spacing:-0.02em">Monograph</span>
            <span style="font-size:10px;font-family:var(--font-mono);padding:3px 8px;border-radius:99px;background:#002FA7;color:#FBF9F4;font-weight:600">ISSUE 09</span>
          </div>
          <div style="height:60px;border-radius:14px;background:#F2EDE2"></div>
          <div style="height:60px;border-radius:14px;background:#F2EDE2;padding:10px 12px;display:flex;align-items:center;gap:12px">
            <div style="width:40px;height:40px;border-radius:10px;background:linear-gradient(135deg in oklch,#FFB800,#EA4325)"></div>
            <div><div style="font-size:13px;font-weight:600;color:#0D0D0F">Motion cadence</div><div style="font-size:11px;color:#6E6A60">3 min read</div></div>
          </div>
        </div>
        <div class="d-sheet" style="position:absolute;inset:0;background:#FBF9F4;opacity:0"></div>
        <div class="d-back" style="position:absolute;left:18px;top:15px;font-size:12px;font-weight:600;color:#002FA7;opacity:0">\u2039 Monograph</div>
        <div class="d-thumb" style="position:absolute;background:linear-gradient(135deg in oklch,#FF4D29,#002FA7);z-index:5"></div>
        <div class="d-title" style="position:absolute;font-weight:700;color:#0D0D0F;white-space:nowrap;transform-origin:left top;z-index:6">Spatial continuity</div>
        <div class="d-body" style="position:absolute;left:22px;right:22px;top:194px;font-size:12px;line-height:1.6;color:#57534E;z-index:6">Title and media morph directly into header and hero without vanishing or rebuilding.</div>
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
      <div style="position:relative;width:440px;height:270px;border-radius:20px;background:#111218;border:1px solid rgba(255,255,255,.09);overflow:hidden">
        <div style="position:absolute;right:18px;top:18px;width:194px;height:234px;border-radius:16px;background:#181922;border:1px solid rgba(255,255,255,.07);overflow:hidden">
          <div style="height:126px;background:linear-gradient(135deg,#1D283A,#3B9EFF)"></div>
          <div style="padding:14px"><div style="font-size:14px;font-weight:600;color:#FAFAF8">Concentric grid</div><div style="font-size:11px;color:#8E8E98;margin-top:4px">Zero reflow</div></div>
        </div>
        <div class="d-veil" style="position:absolute;inset:0;background:rgba(0,0,0,.55);opacity:0;z-index:4"></div>
        <div class="d-card" style="position:absolute;background:#1A1C25;border:1px solid rgba(255,255,255,.12);overflow:hidden;z-index:8;transform-origin:center top">
          <div class="d-art" style="width:100%;background:linear-gradient(135deg,#27314A,#6EC4FF)"></div>
          <div style="padding:14px 18px">
            <div class="d-t" style="font-size:14px;font-weight:600;color:#FAFAF8;transform-origin:left top;white-space:nowrap">Card continuity</div>
            <div class="d-b" style="font-size:12px;color:#94A3B8;margin-top:8px;line-height:1.5">Stays fully opaque during motion. Pulling down shrinks smoothly to 0.82.</div>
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
      <div style="position:relative;width:410px;height:270px;border-radius:22px;background:#000;border:1px solid rgba(255,255,255,.12);overflow:hidden">
        <div class="d-feed" style="position:absolute;inset:0;background:#12131A;padding:16px;display:flex;flex-direction:column;gap:8px;transform-origin:center center">
          <div style="font-size:15px;font-weight:600;color:#FAFAF8">Listen Now</div>
          <div style="height:44px;border-radius:12px;background:rgba(255,255,255,.05)"></div>
          <div style="height:44px;border-radius:12px;background:rgba(255,255,255,.05)"></div>
          <div class="d-dim" style="position:absolute;inset:0;background:#000;opacity:0"></div>
        </div>
        <div class="d-sheet" style="position:absolute;background:#1B1D27;border:1px solid rgba(255,255,255,.12);overflow:hidden;z-index:8">
          <div class="d-cov" style="position:absolute;background:linear-gradient(135deg,#6EC4FF,#1C7DFF);display:flex;align-items:center;justify-content:center;color:#FFF;font-weight:700">\u266A</div>
          <div class="d-ttl" style="position:absolute;color:#FAFAF8;font-weight:600;white-space:nowrap">Midnight Continuity</div>
          <div class="d-ply" style="position:absolute;border-radius:999px;background:#FAFAF8;color:#0A0A0D;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800">\u25B6</div>
          <div class="d-prog" style="position:absolute;left:32px;right:32px;bottom:64px;height:4px;border-radius:99px;background:rgba(255,255,255,.14);overflow:hidden"><div style="width:45%;height:100%;background:#6EC4FF"></div></div>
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
      <div style="width:560px;height:350px;background:radial-gradient(circle at 78% 20%,#114A3B 0%,#08251E 56%,#041310 100%);display:flex;align-items:center;justify-content:center">
      <div style="position:relative;width:430px;height:270px;border-radius:22px;background:rgba(12,34,28,0.88);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 26px 56px -18px rgba(0,0,0,.65);padding:18px;overflow:hidden">
        <div class="d-hdr" style="font-size:18px;font-weight:700;color:#F4FBF8;letter-spacing:-0.02em">Command Index</div>
        <div class="d-sbar" style="position:absolute;left:18px;right:18px;height:38px;border-radius:12px;background:rgba(255,255,255,.08);border:1px solid rgba(200,255,61,.24);padding:0 12px;display:flex;align-items:center;justify-content:space-between;font-size:13px">
          <span class="d-q" style="color:#F4FBF8;font-weight:500"></span>
          <span class="d-can" style="color:#C8FF3D;font-weight:600;font-size:12px">Cancel</span>
        </div>
        <div class="d-r0" style="position:absolute;left:18px;right:18px;height:44px;border-radius:12px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);padding:0 14px;display:flex;align-items:center;font-size:13px;font-weight:500;color:#D6EAE3">Typography scale</div>
        <div class="d-r1" style="position:absolute;left:18px;right:18px;height:44px;border-radius:12px;background:rgba(200,255,61,.11);border:1px solid rgba(200,255,61,.28);padding:0 14px;display:flex;align-items:center;justify-content:space-between;font-size:13px;font-weight:600;color:#F6FFF0"><span>Motion continuity</span><span style="font-size:10px;font-family:var(--font-mono);color:#C8FF3D">MATCH</span></div>
        <div class="d-r2" style="position:absolute;left:18px;right:18px;height:44px;border-radius:12px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);padding:0 14px;display:flex;align-items:center;font-size:13px;font-weight:500;color:#D6EAE3">Optical glass</div>
      </div></div>`;
      const hdr = el.querySelector(".d-hdr"), sbar = el.querySelector(".d-sbar"), q = el.querySelector(".d-q"), can = el.querySelector(".d-can");
      const r0 = el.querySelector(".d-r0"), r1 = el.querySelector(".d-r1"), r2 = el.querySelector(".d-r2");
      return (T) => {
        const p = openHoldClose(T % DUR, 0.5, 0.75, 3.6, 0.8);
        const filt = openHoldClose(T % DUR, 1.35, 0.6, 3.3, 0.6);
        hdr.style.opacity = clamp(1 - p / 0.35);
        sbar.style.top = lerp(52, 18, p) + "px";
        can.style.opacity = clamp((p - 0.3) / 0.5);
        const word = "Motion";
        q.textContent = p > 0.3 ? word.slice(0, Math.round(filt * word.length)) : "Search...";
        q.style.color = filt > 0.05 ? "#FFFFFF" : "rgba(214,234,227,0.55)";
        r0.style.top = lerp(104, 72, p) + "px";
        r0.style.opacity = clamp(1 - filt * 1.4);
        r1.style.top = lerp(lerp(156, 124, p), 72, filt) + "px";
        r1.style.borderColor = filt > 0.5 ? "#C8FF3D" : "rgba(200,255,61,.24)";
        r2.style.top = lerp(208, 176, p) + "px";
        r2.style.opacity = clamp(1 - filt * 1.4);
      };
    },
    // 1.5 Zero-Redraw Chart Expand
    "1.5"(el) {
      el.innerHTML = `
      <div style="position:relative;width:460px;height:270px">
        <div class="d-box" style="position:absolute;background:#14151B;border:1px solid rgba(255,255,255,.10);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 20px 44px rgba(0,0,0,.7);overflow:hidden">
          <div class="d-lbl" style="position:absolute;color:#8E8E98;font-size:12px;font-weight:500">Frame stability</div>
          <div class="d-num" style="position:absolute;color:#FAFAF8;font-weight:700;font-variant-numeric:tabular-nums;transform-origin:left top">98.4%</div>
          ${[0, 1, 2, 3, 4].map((i) => `<div class="d-b${i}" style="position:absolute;border-radius:7px 7px 3px 3px;background:${i === 4 ? "#3B9EFF" : "rgba(255,255,255,0.85)"}"></div>`).join("")}
          <div class="d-ax" style="position:absolute;left:24px;right:24px;bottom:14px;display:flex;justify-content:space-between;font-size:11px;color:#6E6E78"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span></div>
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
        <div class="d-btn" style="position:absolute;right:24px;top:20px;padding:9px 16px;border-radius:999px;background:#0D0D0F;color:#FAFAF8;font-size:13px;font-weight:600">Actions \u25BE</div>
        <div class="d-pop" style="position:absolute;right:24px;top:66px;width:220px;padding:8px;border-radius:18px;background:#FFF;border:1px solid rgba(13,13,15,.09);box-shadow:0 22px 48px -14px rgba(13,13,15,.22);transform-origin:top right">
          <div class="d-hi" style="position:absolute;left:8px;right:8px;height:38px;border-radius:11px;background:rgba(13,13,15,.06)"></div>
          ${["New study", "Duplicate", "Slow-mo 0.3\xD7", "Copy prompt"].map((t, i) => `<div class="d-mi${i}" style="position:relative;z-index:2;height:38px;padding:0 12px;display:flex;align-items:center;font-size:13px;font-weight:500;color:#0D0D0F">${t}</div>`).join("")}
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
      <div style="width:560px;height:350px;background:radial-gradient(circle at 50% 24%,rgba(255,77,41,0.22),#0A0A0E 66%);display:flex;align-items:center;justify-content:center">
      <div style="width:450px;display:flex;flex-direction:column;gap:18px">
        <div class="d-tbar" style="position:relative;height:52px;padding:5px;border-radius:16px;background:rgba(255,255,255,.07);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 16px 36px -14px rgba(0,0,0,.7);display:grid;grid-template-columns:repeat(4,1fr);align-items:center">
          <div class="d-cap" style="position:absolute;top:5px;height:42px;border-radius:11px;background:linear-gradient(135deg in oklch,#FF5A36,#E11D48);box-shadow:0 8px 22px -6px rgba(255,90,54,.65);transform-origin:center center"></div>
          ${["Overview", "Motion", "Timing", "Verify"].map((w, i) => `<div class="d-t${i}" data-interactive="true" style="position:relative;z-index:2;text-align:center;font-size:13px;font-weight:600;cursor:pointer;padding:10px 0;user-select:none">${w}</div>`).join("")}
        </div>
        <div style="position:relative;height:120px;border-radius:20px;background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.09);overflow:hidden;display:flex;align-items:center;padding:0 24px">
          <div class="d-sub" style="font-size:17px;font-weight:600;color:#FAFAF8;letter-spacing:-0.02em">Single shared capsule</div>
        </div>
      </div></div>`;
      const cap = el.querySelector(".d-cap"), sub = el.querySelector(".d-sub");
      const tabs = [0, 1, 2, 3].map((i) => el.querySelector(`.d-t${i}`));
      const labels = ["Single shared capsule", "Leading edge stretches 15%", "Desktop runs at 2/3 speed", "Interruptible mid-flight"];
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
        tabs.forEach((tb, i) => tb.style.color = i === act ? "#FFF" : "#8E8E98");
        sub.textContent = labels[act];
      };
    },
    // 1.8 Orthogonal FLIP Layout Reorder
    "1.8"(el) {
      el.innerHTML = `
      <div style="position:relative;width:420px;height:210px">
        ${["Navigation", "Card expand", "Mini player", "Tab pill"].map((name, i) => `
          <div class="d-f${i}" style="position:absolute;width:200px;height:94px;border-radius:16px;background:#FFF;border:1px solid rgba(13,13,15,.08);box-shadow:0 8px 22px -10px rgba(13,13,15,.14);padding:16px;display:flex;flex-direction:column;justify-content:space-between">
            <span style="width:9px;height:9px;border-radius:99px;background:${["#0D0D0F", "#3B9EFF", "#10B981", "#8E8E98"][i]}"></span>
            <span style="font-size:14px;font-weight:600;color:#0D0D0F">${name}</span>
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
      <div class="d-isl" style="position:relative;background:#0D0D0F;color:#FAFAF8;overflow:hidden;box-shadow:0 20px 48px -14px rgba(13,13,15,.32)">
        <div class="d-s0" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:9px;font-size:14px;font-weight:500"><span style="width:8px;height:8px;border-radius:99px;background:#34D399"></span>Ready</div>
        <div class="d-s1" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:space-between;padding:0 22px">
          <div><div style="font-size:14px;font-weight:600">Analyzing motion</div><div style="font-size:12px;color:#8E8E98">Spring continuity</div></div>
          <div style="display:flex;gap:3px;align-items:center;height:18px">${[0, 1, 2, 3].map((i) => `<span class="d-w${i}" style="width:3px;border-radius:99px;background:#6EC4FF"></span>`).join("")}</div>
        </div>
        <div class="d-s2" style="position:absolute;inset:0;padding:18px 22px;display:flex;flex-direction:column;justify-content:space-between">
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:14px;font-weight:600"><span><span style="color:#34D399;margin-right:6px">\u2713</span>Verified</span><span style="font-size:12px;color:#8E8E98">60 fps</span></div>
          <div style="padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.06);display:flex;justify-content:space-between;font-size:12px"><span>Zero layout shift</span><span style="color:#6EC4FF">0.00 CLS</span></div>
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
      <div class="d-btn" style="position:relative;height:58px;border-radius:999px;background:#FAFAF8;color:#0D0D0F;display:flex;align-items:center;justify-content:center;overflow:hidden;box-shadow:0 18px 40px -10px rgba(0,0,0,.75)">
        <div class="d-i" style="position:absolute;font-size:15px;font-weight:600;white-space:nowrap">Send payment</div>
        <div class="d-l" style="position:absolute"><div class="d-r" style="width:22px;height:22px;border-radius:99px;border:2.5px solid rgba(13,13,15,.16);border-top-color:#0D0D0F"></div></div>
        <div class="d-d" style="position:absolute;display:flex;align-items:center;gap:8px;font-size:15px;font-weight:600;white-space:nowrap"><span style="width:20px;height:20px;border-radius:99px;background:#10B981;color:#FFF;display:inline-flex;align-items:center;justify-content:center;font-size:11px">\u2713</span>Sent</div>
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
        { c: "#8E8E98", t: "Export ready", s: "render_60fps.mp4", tm: "2m" },
        { c: "#6EC4FF", t: "Build deployed", s: "Edge production live", tm: "18s" },
        { c: "#34D399", t: "Payment received", s: "$2,840.00 settled", tm: "Now" }
      ].map((m, idx) => `
          <div class="d-t${2 - idx}" style="position:absolute;left:0;right:0;height:64px;border-radius:16px;background:#14151B;border:1px solid rgba(255,255,255,.10);box-shadow:0 12px 30px -8px rgba(0,0,0,.75);padding:0 16px;display:flex;align-items:center;justify-content:space-between;transform-origin:center top">
            <div style="display:flex;align-items:center;gap:12px"><span style="width:8px;height:8px;border-radius:99px;background:${m.c}"></span><div><div style="font-size:13px;font-weight:600;color:#FAFAF8">${m.t}</div><div style="font-size:11px;color:#8E8E98">${m.s}</div></div></div>
            <span style="font-size:11px;color:#6E6E78">${m.tm}</span>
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
      <div style="width:560px;height:350px;background:linear-gradient(155deg,#F2EDE2 0%,#E8E1D3 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px">
        <div style="font-size:11.5px;font-family:var(--font-mono);font-weight:600;letter-spacing:0.06em;color:#6E685B">TREASURY LEDGER \xB7 USD</div>
        <div style="display:inline-flex;align-items:center;font-size:62px;font-weight:600;letter-spacing:-0.035em;font-variant-numeric:tabular-nums;color:#111113;height:66px;line-height:66px">
          <span style="color:#857E70;font-weight:500">$</span>
          <span style="height:66px;overflow:hidden"><span class="d-n0" style="display:flex;flex-direction:column"></span></span>
          <span style="color:#857E70">,</span>
          <span style="height:66px;overflow:hidden"><span class="d-n1" style="display:flex;flex-direction:column"></span></span>
          <span style="height:66px;overflow:hidden"><span class="d-n2" style="display:flex;flex-direction:column"></span></span>
          <span style="height:66px;overflow:hidden"><span class="d-n3" style="display:flex;flex-direction:column"></span></span>
          <span style="color:#857E70">.</span>
          <span style="height:66px;overflow:hidden"><span class="d-n4" style="display:flex;flex-direction:column"></span></span>
          <span style="height:66px;overflow:hidden"><span class="d-n5" style="display:flex;flex-direction:column"></span></span>
        </div>
        <div style="padding:6px 15px;border-radius:999px;background:#0D2E24;font-size:13px;font-weight:600;color:#C8FF3D;box-shadow:0 10px 24px -12px rgba(13,46,36,.55)"><span style="display:inline-block;width:7px;height:7px;border-radius:99px;background:#C8FF3D;margin-right:7px"></span>+$1,566.50</div>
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
      const words = "Interfaces feel calm when motion carries spatial memory.".split(" ");
      el.innerHTML = `
      <div style="width:430px;display:flex;flex-direction:column;gap:14px">
        <div class="d-th" style="border-radius:14px;background:rgba(13,13,15,.038);border:1px solid rgba(13,13,15,.06);overflow:hidden">
          <div style="height:38px;padding:0 14px;display:flex;align-items:center;justify-content:space-between;font-size:12px;font-weight:500;color:#5C5C66">
            <span><span style="display:inline-block;width:6px;height:6px;border-radius:99px;background:#3B9EFF;margin-right:8px"></span><span class="d-tl">Thinking...</span></span><span>\u2304</span>
          </div>
          <div class="d-tb" style="padding:0 14px 12px;font-size:11.5px;line-height:1.5;color:#7A7A85">Measuring bounds, preserving anchor, fading past 50%.</div>
        </div>
        <div class="d-pr" style="position:relative;font-size:21px;font-weight:500;line-height:1.45;color:#0D0D0F;min-height:70px">
          ${words.map((w, i) => `<span class="d-w${i}" style="display:inline-block;margin-right:0.24em">${w}</span>`).join("")}
          <span class="d-dot" style="position:absolute;width:9px;height:9px;border-radius:99px;background:#0D0D0F"></span>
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
        tl.textContent = t < 1.6 || t > 5.4 ? "Thinking..." : "Thought for 1.2s";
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
      <div style="width:360px;border-radius:22px;background:#FAFAF8;color:#0D0D0F;overflow:hidden;box-shadow:0 24px 56px -14px rgba(0,0,0,.85)">
        <div style="height:46px;padding:0 20px;border-bottom:1px solid rgba(13,13,15,.06);display:flex;align-items:center;justify-content:space-between">
          <span class="d-sl" style="font-size:12px;font-weight:600;color:#7A7A85">Step 1 of 3</span>
          <div style="display:flex;gap:5px">${[0, 1, 2].map((i) => `<span class="d-p${i}" style="height:5px;border-radius:99px"></span>`).join("")}</div>
        </div>
        <div class="d-vp" style="position:relative;overflow:hidden">
          <div class="d-s0" style="position:absolute;inset:0;padding:18px 20px"><div style="font-size:17px;font-weight:600">Choose speed</div><div style="margin-top:10px;display:flex;flex-direction:column;gap:7px"><div style="padding:9px 12px;border-radius:10px;background:#0D0D0F;color:#FFF;display:flex;justify-content:space-between;font-size:12px"><span>Standard</span><span>Free</span></div><div style="padding:9px 12px;border-radius:10px;background:rgba(13,13,15,.05);display:flex;justify-content:space-between;font-size:12px"><span>Instant</span><span>$1.50</span></div></div></div>
          <div class="d-s1" style="position:absolute;inset:0;padding:18px 20px"><div style="font-size:17px;font-weight:600">Confirm transfer</div><div style="font-size:12px;color:#6E6E78;margin-top:6px">Sending $2,840.00 with zero jump.</div></div>
          <div class="d-s2" style="position:absolute;inset:0;padding:18px 20px"><div style="font-size:17px;font-weight:600"><span style="color:#10B981;margin-right:6px">\u2713</span>Complete</div><div style="font-size:12px;color:#6E6E78;margin-top:6px">Height adapted across all 3 steps.</div></div>
        </div>
      </div>`;
      const vp = el.querySelector(".d-vp"), sl = el.querySelector(".d-sl");
      const ds = [0, 1, 2].map((i) => el.querySelector(`.d-p${i}`)), ss = [0, 1, 2].map((i) => el.querySelector(`.d-s${i}`));
      const hs = [148, 94, 114];
      return (T) => {
        const t = (T + 0.6) % DUR, seg = Math.floor(t / 2) % 3, lt = t - seg * 2, prev = (seg + 2) % 3;
        const u = clamp(lt / 0.6), e = easeApple(u);
        vp.style.height = lerp(hs[prev], hs[seg], e) + "px";
        sl.textContent = `Step ${seg + 1} of 3`;
        ds.forEach((d, i) => {
          d.style.width = i === seg ? "18px" : "5px";
          d.style.background = i === seg ? "#0D0D0F" : "rgba(13,13,15,.16)";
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
          <div class="d-mb" style="position:absolute;top:52px;height:54px;border-radius:99px;background:#0D0D0F"></div>
          <div class="d-ob" style="position:absolute;top:52px;width:54px;height:54px;border-radius:99px;background:#0D0D0F"></div>
        </div>
        <div class="d-mf" style="position:absolute;top:52px;height:54px;display:flex;align-items:center;justify-content:space-between;padding:0 18px;color:#FAFAF8">
          <span style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600"><span style="width:8px;height:8px;border-radius:99px;background:#34D399"></span>Voice active</span>
          <span style="font-size:12px;color:#8E8E98;font-variant-numeric:tabular-nums">01:24</span>
        </div>
        <div class="d-of" style="position:absolute;top:52px;width:54px;height:54px;display:flex;align-items:center;justify-content:center">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6EC4FF" stroke-width="2.4" stroke-linecap="round"><path d="M12 4v16M7 8v8M17 8v8"/></svg>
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
        <div class="d-bub" style="position:absolute;top:8px;padding:6px 13px;border-radius:99px;background:#FAFAF8;color:#0D0D0F;font-size:14px;font-weight:600;font-variant-numeric:tabular-nums;transform-origin:center bottom;pointer-events:none">50%</div>
        <div class="d-trk" data-interactive="true" style="position:relative;width:320px;height:36px;margin-top:34px;border-radius:99px;background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.08);overflow:hidden;cursor:ew-resize">
          <div class="d-fl" style="position:absolute;left:0;top:0;bottom:0;background:#FAFAF8;border-radius:99px;pointer-events:none"></div>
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
      <div style="position:relative;width:560px;height:350px;background:radial-gradient(circle at 50% 50%,#18359E 0%,#09133D 58%,#040717 100%);display:flex;align-items:center;justify-content:center">
      <div class="d-rng" style="position:absolute;width:244px;height:244px;border-radius:999px;border:1.5px dashed rgba(212,255,62,.24)"></div>
      <div class="d-btn" style="width:172px;height:58px;border-radius:999px;background:#D4FF3E;color:#09133D;display:flex;align-items:center;justify-content:center;box-shadow:0 22px 48px -10px rgba(212,255,62,.42)">
        <span class="d-in" style="font-size:15px;font-weight:700;letter-spacing:-0.01em">Explore \u2192</span>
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
      <div style="position:relative;width:560px;height:350px;background:linear-gradient(135deg in oklch,#FFE0CC 0%,#D8ECFF 54%,#E8DEFF 100%);display:flex;align-items:center;justify-content:center">
      <div style="height:72px;padding:0 16px 11px;border-radius:24px;background:rgba(255,255,255,.52);backdrop-filter:blur(16px);box-shadow:inset 0 1px 0 rgba(255,255,255,.85),0 20px 44px -18px rgba(13,13,15,.22);display:flex;align-items:flex-end;gap:10px;margin-top:34px">
        ${icons.map((ic, i) => `<div class="d-i${i}" style="width:46px;height:46px;border-radius:13px;background:${ic.bg};box-shadow:0 8px 18px -6px rgba(0,0,0,.32),inset 0 1px 0 rgba(255,255,255,.35);display:flex;align-items:center;justify-content:center;color:#FFFFFF;flex-shrink:0"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">${ic.svg}</svg></div>`).join("")}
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
          <div class="d-u" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:flex-end;padding-right:18px;background:#8E8E98">
            <span class="d-p" style="color:#FFF;font-size:12px;font-weight:600">\u2713 Archive</span>
          </div>
          <div class="d-f0" style="position:absolute;inset:0;border-radius:15px;background:#FFF;border:1px solid rgba(13,13,15,.08);padding:0 16px;display:flex;align-items:center;justify-content:space-between"><span style="font-size:13px;font-weight:600;color:#0D0D0F">Design review</span><span style="font-size:11px;color:#8E8E98">2m</span></div>
        </div>
        <div class="d-w1" style="position:absolute;left:0;right:0;top:72px;height:62px;border-radius:15px;background:#FFF;border:1px solid rgba(13,13,15,.08);padding:0 16px;display:flex;align-items:center;justify-content:space-between"><span style="font-size:13px;font-weight:600;color:#0D0D0F">Release v3.0</span><span style="font-size:11px;color:#8E8E98">14m</span></div>
        <div class="d-w2" style="position:absolute;left:0;right:0;top:144px;height:62px;border-radius:15px;background:#FFF;border:1px solid rgba(13,13,15,.08);padding:0 16px;display:flex;align-items:center;justify-content:space-between"><span style="font-size:13px;font-weight:600;color:#0D0D0F">Motion tokens</span><span style="font-size:11px;color:#8E8E98">1h</span></div>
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
          <div style="position:relative;display:flex;justify-content:space-between;align-items:flex-end"><div><div style="font-size:18px;font-weight:600;color:#FAFAF8">Continuity 03</div><div style="font-size:11px;color:rgba(255,255,255,.45);margin-top:2px">\u2022\u2022\u2022\u2022 2026</div></div><span style="width:8px;height:8px;border-radius:99px;background:#6EC4FF"></span></div>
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
        <div style="font-variant-numeric:tabular-nums"><span class="d-v" style="font-size:48px;font-weight:600;letter-spacing:-.03em">50</span><span style="font-size:18px;color:#8E8E98;margin-left:4px">mm</span></div>
        <div class="d-r" style="position:relative;width:440px;height:72px;overflow:hidden;-webkit-mask-image:linear-gradient(to right,transparent,black 18%,black 82%,transparent);mask-image:linear-gradient(to right,transparent,black 18%,black 82%,transparent)">
          <div style="position:absolute;left:50%;top:2px;bottom:14px;width:2px;margin-left:-1px;background:#3B9EFF;z-index:5"></div>
        </div>
      </div>`;
      const rEl = el.querySelector(".d-r"), vEl = el.querySelector(".d-v"), ticks = [];
      for (let mm = 10; mm <= 100; mm++) {
        const tk = document.createElement("div");
        tk.style.cssText = "position:absolute;bottom:14px;width:1.8px;background:#0D0D0F;border-radius:99px";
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
        { bg: "#FAFAF8", fg: "#0D0D0F", tag: "01 / FORM", t: "Spatial clarity", dot: "#0D0D0F" },
        { bg: "#ECECE8", fg: "#0D0D0F", tag: "02 / MOTION", t: "Spring momentum", dot: "#3B9EFF" },
        { bg: "#181920", fg: "#FAFAF8", tag: "03 / CRAFT", t: "Tactile weight", dot: "#34D399" }
      ].map((c, i) => `
          <div class="d-c${i}" style="position:absolute;left:50px;top:32px;width:260px;height:166px;border-radius:20px;background:${c.bg};color:${c.fg};padding:20px;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 22px 48px -12px rgba(0,0,0,.85);border:1px solid rgba(255,255,255,.14)">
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
        <div class="d-bar" style="position:absolute;top:16px;left:220px;height:40px;padding:0 8px;border-radius:99px;background:#0D0D0F;color:#FAFAF8;display:flex;align-items:center;gap:10px;font-size:12px;font-weight:600;box-shadow:0 16px 36px -8px rgba(13,13,15,.35);transform-origin:center bottom">
          <span style="padding-left:6px">B</span><span style="font-style:italic">I</span><span>Link</span><span style="color:#6EC4FF;padding-right:6px">\u25CF Ask</span>
        </div>
        <div style="font-size:24px;font-weight:500;line-height:1.48;color:#0D0D0F;text-align:center">
          Craft lives in the <span style="position:relative;display:inline-block;padding:0 4px"><span class="d-hl" style="position:absolute;left:0;top:3px;bottom:2px;border-radius:6px;background:rgba(59,158,255,.22)"></span><span style="position:relative">quiet details</span></span><br/>between frames.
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
        <div style="position:relative;width:142px;height:142px;border-radius:999px;background:#FFF;border:1px solid rgba(13,13,15,.08);box-shadow:0 18px 36px -12px rgba(13,13,15,.16);display:flex;flex-direction:column;align-items:center;justify-content:center">
          <div class="d-r" style="position:absolute;inset:0"><div style="position:absolute;top:11px;left:50%;width:6px;height:6px;margin-left:-3px;border-radius:99px;background:#3B9EFF"></div></div>
          <div class="d-dg" style="font-size:34px;font-weight:600;letter-spacing:-.03em;font-variant-numeric:tabular-nums">22.0\xB0</div>
          <div style="font-size:10px;font-weight:600;color:#8E8E98;letter-spacing:.08em">TARGET</div>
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
          it.ln.setAttribute("stroke", it.i <= act && hb > 0.35 ? "#3B9EFF" : "#0D0D0F");
          it.ln.setAttribute("opacity", it.i <= act ? 0.55 + hb * 0.45 : it.maj ? 0.2 : 0.1);
        });
      };
    },
    // 4.6 Variable Weight Typography Wave
    "4.6"(el) {
      el.innerHTML = `<div style="display:flex;gap:3px;font-size:66px;letter-spacing:.02em;color:#FAFAF8">${"PRECISION".split("").map((c, i) => `<span class="d-c${i}" style="display:inline-block;transform-origin:center bottom">${c}</span>`).join("")}</div>`;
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
    grad.addColorStop(0, "#F5F4F0");
    grad.addColorStop(0.55, "#ECEAE4");
    grad.addColorStop(1, "#E3E6EE");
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
    orb1.addColorStop(0, "rgba(59,158,255,0.52)");
    orb1.addColorStop(0.6, "rgba(14,165,233,0.16)");
    orb1.addColorStop(1, "rgba(59,158,255,0)");
    ctx.fillStyle = orb1;
    ctx.fillRect(0, 0, w, h);
    const orb2 = ctx.createRadialGradient(w * 0.72, h * 0.62, 10, w * 0.72, h * 0.62, 145);
    orb2.addColorStop(0, "rgba(249,115,22,0.42)");
    orb2.addColorStop(0.6, "rgba(244,63,94,0.15)");
    orb2.addColorStop(1, "rgba(249,115,22,0)");
    ctx.fillStyle = orb2;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#0D0D0F";
    ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText("OPTICAL STUDY 05.1", 42, 62);
    ctx.font = "700 66px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText("Refraction", 38, 178);
    ctx.fillStyle = "rgba(13,13,15,0.55)";
    ctx.font = "500 22px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText("Convex SDF \xB7 RGB Dispersion \xB7 Fresnel", 42, 224);
    const cols = ["#0D0D0F", "#3B9EFF", "#10B981", "#F59E0B", "#EF4444"];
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
    sp.addColorStop(0, "#FF6B4A");
    sp.addColorStop(0.42, "#3B9EFF");
    sp.addColorStop(0.76, "#141724");
    sp.addColorStop(1, "#0A0A0D");
    ctx.fillStyle = sp;
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.48, 130, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#FAFAF8";
    ctx.textAlign = "center";
    ctx.font = "700 68px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText("FLUTED", w * 0.5, h * 0.55);
    ctx.fillStyle = "rgba(250,250,248,0.68)";
    ctx.font = "500 15px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText("ARCHITECTURAL RIBBED GLASS CURTAIN", w * 0.5, h * 0.67);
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
        <div class="d-n1" style="position:absolute;width:154px;padding:12px 14px;border-radius:16px;background:#FFFFFF;border:1px solid rgba(13,13,15,.11);box-shadow:0 12px 26px -14px rgba(0,0,0,.18)">
          <div style="font-size:10px;font-weight:600;color:#3B9EFF;letter-spacing:.04em">TRIGGER</div>
          <div style="font-size:14px;font-weight:600;color:#0D0D0F;margin-top:2px">On Deploy</div>
          <div style="font-size:11px;color:#72727C;margin-top:4px">main \xB7 sha 84f2a</div>
          <div style="position:absolute;right:-6px;top:50%;transform:translateY(-50%);width:12px;height:12px;border-radius:99px;background:#3B9EFF;border:2.5px solid #FFF;box-shadow:0 0 0 1px rgba(59,158,255,.4)"></div>
        </div>
        <div class="d-n2" style="position:absolute;left:344px;top:114px;width:156px;padding:12px 14px;border-radius:16px;background:#FFFFFF;border:1px solid rgba(13,13,15,.11);box-shadow:0 12px 26px -14px rgba(0,0,0,.18)">
          <div style="font-size:10px;font-weight:600;color:#10B981;letter-spacing:.04em">ACTION</div>
          <div style="font-size:14px;font-weight:600;color:#0D0D0F;margin-top:2px">Warm Edge CDN</div>
          <div style="font-size:11px;color:#72727C;margin-top:4px">38 regions \xB7 12ms</div>
          <div style="position:absolute;left:-6px;top:50%;transform:translateY(-50%);width:12px;height:12px;border-radius:99px;background:#10B981;border:2.5px solid #FFF;box-shadow:0 0 0 1px rgba(16,185,129,.4)"></div>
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
        <div class="d-hex" style="position:absolute;padding:5px 10px;border-radius:99px;background:#0A0A0D;border:1px solid rgba(255,255,255,.16);color:#FAFAF8;font-family:var(--font-mono);font-size:11px;font-weight:600;display:flex;align-items:center;gap:6px;transform:translate(-50%, 62px);box-shadow:0 10px 24px rgba(0,0,0,.45)">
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
      g1.addColorStop(0.32, "#3B9EFF");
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
        <div class="d-card" style="position:relative;width:330px;height:208px;border-radius:24px;transform-style:preserve-3d;background:linear-gradient(145deg,#FFFFFF,#F1F2F6);border:1px solid rgba(13,13,15,.11);box-shadow:0 28px 54px -22px rgba(13,13,15,.26)">
          <div class="d-glare" style="position:absolute;inset:0;border-radius:24px;pointer-events:none;overflow:hidden">
            <div class="d-sheen" style="position:absolute;width:240px;height:240px;border-radius:999px;background:radial-gradient(circle,rgba(255,255,255,.92),rgba(59,158,255,.16) 46%,transparent 72%);transform:translate(-50%,-50%)"></div>
          </div>
          <div style="position:absolute;inset:20px;transform:translateZ(24px);display:flex;flex-direction:column;justify-content:space-between;pointer-events:none">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span style="font-size:11px;font-weight:600;letter-spacing:.08em;color:#72727C">SPATIAL PASS</span>
              <span style="width:26px;height:26px;border-radius:99px;background:#0D0D0F;display:flex;align-items:center;justify-content:center;color:#FFF;font-size:12px">\u2726</span>
            </div>
            <div>
              <div style="font-size:24px;font-weight:700;letter-spacing:-0.03em;color:#0D0D0F">Continuity Pro</div>
              <div style="font-size:12px;color:#6E6E78;margin-top:2px">Z-Layer Parallax \xB7 0 / 24 / 46px</div>
            </div>
          </div>
          <div style="position:absolute;right:22px;bottom:22px;transform:translateZ(46px);padding:7px 13px;border-radius:99px;background:#0D0D0F;color:#FAFAF8;font-size:12px;font-weight:600;box-shadow:0 12px 24px rgba(13,13,15,.28)">Active</div>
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
          ctx.fillStyle = "#0A0A0D";
          ctx.fillRect(0, 0, STAGE_W, STAGE_H);
          const halo = ctx.createRadialGradient(ax, ay, 4, ax, ay, 118);
          halo.addColorStop(0, "rgba(59,158,255,0.22)");
          halo.addColorStop(1, "rgba(59,158,255,0)");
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
              const R = Math.round(lerp(90, 110, influence));
              const G = Math.round(lerp(94, 196, influence));
              const B = Math.round(lerp(108, 255, influence));
              ctx.fillStyle = `rgba(${R},${G},${B},${(0.42 + influence * 0.58).toFixed(2)})`;
              ctx.fill();
            }
          }
          ctx.beginPath();
          ctx.arc(ax, ay, 11, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(110,196,255,0.85)";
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
        { amp: 86, freq: 1.9, spd: 2.6, color: "rgba(59,158,255,0.88)", width: 3.2 },
        { amp: 68, freq: 2.7, spd: -2.1, color: "rgba(110,231,255,0.68)", width: 2.2 },
        { amp: 52, freq: 3.5, spd: 3.3, color: "rgba(250,250,248,0.52)", width: 1.6 }
      ];
      return (T) => {
        const t = T % DUR3;
        const ph = t / DUR3 * Math.PI * 2;
        const energy = 0.42 + 0.58 * (0.5 + 0.5 * Math.sin(ph * 2 - 0.6));
        ctx.fillStyle = "#0A0A0D";
        ctx.fillRect(0, 0, STAGE_W, STAGE_H);
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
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
        ctx.fillStyle = "rgba(250,250,248,0.52)";
        ctx.font = "500 12px -apple-system, BlinkMacSystemFont, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("Listening \xB7 48 kHz Harmonic Field", STAGE_W * 0.5, STAGE_H - 28);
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
      <div style="width:448px;padding:22px 24px;border-radius:22px;background:#FFFFFF;border:1px solid rgba(13,13,15,.09);box-shadow:0 18px 40px -22px rgba(0,0,0,.14)">
        <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:14px">
          <div>
            <div style="font-size:12px;color:#72727C;font-weight:500">Net Revenue \xB7 14d</div>
            <div class="d-val" style="font-size:30px;font-weight:700;letter-spacing:-0.03em;font-variant-numeric:tabular-nums;color:#0D0D0F">$48,920</div>
          </div>
          <div class="d-day" style="font-size:12px;font-weight:600;padding:4px 10px;border-radius:99px;background:rgba(16,185,129,.12);color:#059669">Day 10</div>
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
            <path d="${pathD}" fill="none" stroke="#0D0D0F" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
            <line class="d-ln" x1="0" y1="0" x2="0" y2="${H}" stroke="rgba(13,13,15,0.28)" stroke-width="1.2" stroke-dasharray="3 3"/>
            <circle class="d-pt" cx="0" cy="0" r="5.5" fill="#3B9EFF" stroke="#FFF" stroke-width="2.5"/>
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
          day.textContent = `Day ${Math.round(idxF) + 1}`;
        },
        destroy() {
          ptr.destroy();
        }
      };
    },
    // 6.3 Kinetic Text Scramble Decode
    "6.3"(el) {
      const words = ["CONTINUITY", "PRECISION ", "SPATIAL UI"];
      const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+-";
      el.innerHTML = `
      <div style="display:flex;flex-direction:column;align-items:center;gap:14px">
        <div style="font-size:11px;letter-spacing:.14em;color:#72727C;font-weight:600">DECODE STREAM \xB7 60 FPS</div>
        <div class="d-txt" style="font-family:var(--font-mono);font-size:44px;font-weight:700;letter-spacing:.06em;color:#FAFAF8">CONTINUITY</div>
        <div style="width:260px;height:3px;border-radius:99px;background:rgba(255,255,255,.10);overflow:hidden">
          <div class="d-bar" style="height:100%;background:#3B9EFF;border-radius:99px"></div>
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
              <div class="d-pct-${i}" style="font-size:24px;font-weight:700;color:#FAFAF8;font-variant-numeric:tabular-nums">0%</div>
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
          <path class="d-ink" d="${pathD}" fill="none" stroke="#0D0D0F" stroke-width="7.5" stroke-linecap="round"/>
          <circle class="d-nib" r="7" fill="#3B9EFF" stroke="#FAFAF8" stroke-width="2.5"/>
        </svg>
        <div style="position:absolute;bottom:14px;left:50%;transform:translateX(-50%);font-size:12px;color:#72727C;font-weight:500">Spring-Damper Ink Ribbon \xB7 120Hz Path Sampling</div>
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
      <div style="width:456px;padding:22px 24px;border-radius:22px;background:#14151B;border:1px solid rgba(255,255,255,.10)">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px">
          <div style="display:flex;align-items:center;gap:10px">
            <div style="width:32px;height:32px;border-radius:99px;background:#FAFAF8;color:#0A0A0D;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700">\u25B6</div>
            <div>
              <div style="font-size:14px;font-weight:600;color:#FAFAF8">Studio Memo 04</div>
              <div style="font-size:11px;color:#8E8E98">Spatial Continuity \xB7 24-bit WAV</div>
            </div>
          </div>
          <div class="d-tm" style="font-family:var(--font-mono);font-size:12px;color:#A1A1AA;font-variant-numeric:tabular-nums">00:00 / 00:42</div>
        </div>
        <div style="position:relative;height:84px;display:flex;align-items:center;justify-content:space-between;gap:4px">
          ${heights.map((h, i) => `<div class="d-b" data-h="${h}" style="flex:1;height:${h}px;border-radius:99px;background:rgba(255,255,255,.18);transition:background-color 80ms linear"></div>`).join("")}
          <div class="d-head" style="position:absolute;top:-4px;bottom:-4px;width:2px;background:#FAFAF8;border-radius:99px;box-shadow:0 0 12px rgba(255,255,255,.8)"></div>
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
            b.style.background = u <= p ? "#3B9EFF" : "rgba(255,255,255,0.18)";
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
      <div class="d-box" style="width:390px;border-radius:18px;background:#14151B;border:1px solid rgba(255,255,255,.12);box-shadow:0 24px 56px rgba(0,0,0,.55);overflow:hidden">
        <div style="height:46px;padding:0 16px;border-bottom:1px solid rgba(255,255,255,.08);display:flex;align-items:center;gap:8px">
          <span style="font-size:12px;color:#8E8E98">\u2318K</span>
          <span class="d-bc" style="padding:3px 9px;border-radius:7px;background:rgba(59,158,255,.18);color:#6EC4FF;font-size:12px;font-weight:600;opacity:0;transform:translateX(-8px)">Appearance \u203A</span>
          <span class="d-ph" style="font-size:13px;color:#8E8E98">Search commands...</span>
        </div>
        <div class="d-body" style="position:relative;overflow:hidden;height:152px">
          <div class="d-p1" style="position:absolute;inset:0;padding:8px">
            <div style="padding:9px 12px;border-radius:10px;background:rgba(255,255,255,.08);color:#FAFAF8;font-size:13px;font-weight:500;display:flex;justify-content:space-between"><span>Appearance</span><span style="color:#8E8E98">\u21B5</span></div>
            <div style="padding:9px 12px;border-radius:10px;color:#A1A1AA;font-size:13px">Keyboard Shortcuts</div>
            <div style="padding:9px 12px;border-radius:10px;color:#A1A1AA;font-size:13px">Export Design Tokens</div>
          </div>
          <div class="d-p2" style="position:absolute;inset:0;padding:8px">
            <div style="padding:9px 12px;border-radius:10px;background:rgba(59,158,255,.16);color:#FAFAF8;font-size:13px;font-weight:500;display:flex;justify-content:space-between"><span>Gallery Light</span><span style="color:#6EC4FF">Active</span></div>
            <div style="padding:9px 12px;border-radius:10px;color:#A1A1AA;font-size:13px">Velvet Obsidian</div>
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
        ph.textContent = p > 0.45 ? "Choose surface theme..." : "Search commands...";
      };
    },
    // 7.2 Safe-Triangle Submenu Hover Intent
    "7.2"(el) {
      el.innerHTML = `
      <div style="position:relative;width:440px;height:230px">
        <div style="position:absolute;left:24px;top:24px;width:170px;padding:6px;border-radius:14px;background:#FFFFFF;border:1px solid rgba(13,13,15,.11);box-shadow:0 16px 34px -16px rgba(0,0,0,.18)">
          <div style="padding:8px 11px;border-radius:9px;font-size:13px;color:#6E6E78">New File</div>
          <div style="padding:8px 11px;border-radius:9px;font-size:13px;font-weight:600;background:#0D0D0F;color:#FAFAF8;display:flex;justify-content:space-between"><span>Export As</span><span>\u203A</span></div>
          <div style="padding:8px 11px;border-radius:9px;font-size:13px;color:#6E6E78">Preferences</div>
          <div style="padding:8px 11px;border-radius:9px;font-size:13px;color:#6E6E78">Archive</div>
        </div>
        <div style="position:absolute;left:212px;top:46px;width:184px;padding:6px;border-radius:14px;background:#FFFFFF;border:1px solid rgba(13,13,15,.11);box-shadow:0 16px 34px -16px rgba(0,0,0,.18)">
          <div style="padding:8px 11px;border-radius:9px;font-size:13px;color:#6E6E78">PNG Sequence</div>
          <div style="padding:8px 11px;border-radius:9px;font-size:13px;color:#6E6E78">MP4 \xB7 60fps</div>
          <div class="d-sub" style="padding:8px 11px;border-radius:9px;font-size:13px;font-weight:600;color:#0D0D0F">Design Tokens</div>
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
        sub.style.color = p > 0.78 ? "#0284C7" : "#0D0D0F";
      };
    },
    // 7.3 Snap-to-Grid Alignment Guides
    "7.3"(el) {
      el.innerHTML = `
      <div style="position:relative;width:480px;height:260px">
        <div style="position:absolute;left:56px;top:66px;width:136px;height:126px;border-radius:16px;background:#FFFFFF;border:1px solid rgba(13,13,15,.12);display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:600;color:#72727C">Layer A</div>
        <div class="d-guide-h" style="position:absolute;left:32px;right:32px;top:66px;height:1px;background:#F43F5E;opacity:0"></div>
        <div class="d-guide-b" style="position:absolute;left:32px;right:32px;top:192px;height:1px;background:#F43F5E;opacity:0"></div>
        <div class="d-gap" style="position:absolute;left:192px;top:129px;width:24px;height:1px;background:#3B9EFF;opacity:0">
          <span style="position:absolute;top:-22px;left:50%;transform:translateX(-50%);padding:2px 6px;border-radius:6px;background:#3B9EFF;color:#FFF;font-size:10px;font-weight:600">24</span>
        </div>
        <div class="d-card" style="position:absolute;width:136px;height:126px;border-radius:16px;background:#0D0D0F;color:#FAFAF8;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:600;box-shadow:0 16px 32px -14px rgba(0,0,0,.35)">Layer B</div>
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
      <div style="position:relative;width:300px;height:270px;border-radius:26px;background:#14151B;border:1px solid rgba(255,255,255,.10);overflow:hidden">
        <div style="position:absolute;inset:0;filter:url(#${uid})">
          <div style="position:absolute;left:50%;top:-14px;width:44px;height:28px;transform:translateX(-50%);border-radius:99px;background:#3B9EFF"></div>
          <div class="d-drop" style="position:absolute;left:50%;top:12px;width:32px;height:32px;transform:translateX(-50%);border-radius:99px;background:#3B9EFF"></div>
        </div>
        <svg class="d-spin" width="18" height="18" viewBox="0 0 24 24" style="position:absolute;left:50%;top:28px;transform:translate(-50%,-50%);opacity:0">
          <circle cx="12" cy="12" r="8" fill="none" stroke="#FAFAF8" stroke-width="2.5" stroke-dasharray="34 18" stroke-linecap="round"/>
        </svg>
        <div class="d-feed" style="position:absolute;left:14px;right:14px;top:18px;display:flex;flex-direction:column;gap:10px">
          <div style="height:56px;border-radius:14px;background:rgba(255,255,255,.07);padding:12px 14px">
            <div style="width:92px;height:9px;border-radius:99px;background:rgba(255,255,255,.36)"></div>
            <div style="width:168px;height:7px;border-radius:99px;background:rgba(255,255,255,.14);margin-top:9px"></div>
          </div>
          <div style="height:56px;border-radius:14px;background:rgba(255,255,255,.05);padding:12px 14px">
            <div style="width:118px;height:9px;border-radius:99px;background:rgba(255,255,255,.26)"></div>
            <div style="width:140px;height:7px;border-radius:99px;background:rgba(255,255,255,.11);margin-top:9px"></div>
          </div>
          <div style="height:56px;border-radius:14px;background:rgba(255,255,255,.04)"></div>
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
            <div class="d-tile" data-i="${i}" style="height:98px;border-radius:16px;background:#FFFFFF;border:1.5px solid rgba(13,13,15,.09);padding:12px;display:flex;flex-direction:column;justify-content:space-between;transition:transform 180ms cubic-bezier(.22,1.14,.36,1),border-color 140ms ease,background-color 140ms ease">
              <div style="width:26px;height:26px;border-radius:8px;background:#F2F2EE"></div>
              <div style="font-size:12px;font-weight:600;color:#0D0D0F">${name}</div>
            </div>`).join("")}
        </div>
        <div class="d-box" style="position:absolute;border:1.5px solid #3B9EFF;background:rgba(59,158,255,.14);border-radius:6px;pointer-events:none"></div>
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
          tile.style.borderColor = hit ? "#3B9EFF" : "rgba(13,13,15,.09)";
          tile.style.background = hit ? "rgba(59,158,255,.07)" : "#FFFFFF";
          tile.style.transform = hit ? "scale(0.97)" : "scale(1)";
        });
      };
    },
    // 7.6 Resizable Split-Pane Divider
    "7.6"(el) {
      el.innerHTML = `
      <div style="width:460px;height:242px;border-radius:18px;background:#14151B;border:1px solid rgba(255,255,255,.11);display:flex;overflow:hidden">
        <div class="d-left" style="padding:16px;background:rgba(255,255,255,.03);display:flex;flex-direction:column;justify-content:space-between;overflow:hidden">
          <div style="font-size:11px;font-weight:600;color:#8E8E98;letter-spacing:.06em">INSPECTOR</div>
          <div class="d-lw" style="font-family:var(--font-mono);font-size:18px;font-weight:600;color:#FAFAF8">180px</div>
        </div>
        <div class="d-div" style="width:12px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.04);border-left:1px solid rgba(255,255,255,.08);border-right:1px solid rgba(255,255,255,.08);flex-shrink:0">
          <div class="d-bar" style="width:3px;height:36px;border-radius:99px;background:#3B9EFF"></div>
        </div>
        <div class="d-right" style="flex:1;padding:16px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden">
          <div style="font-size:11px;font-weight:600;color:#8E8E98;letter-spacing:.06em">CANVAS STAGE</div>
          <div class="d-rw" style="font-family:var(--font-mono);font-size:18px;font-weight:600;color:#6EC4FF">268px</div>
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
          <span class="d-lbl" style="font-size:11px;font-weight:700;letter-spacing:.12em;color:#55555E">POWER \xB7 OFF</span>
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
        led.style.background = active ? "#10B981" : "#8E8E98";
        led.style.boxShadow = active ? "0 0 12px rgba(16,185,129,0.85)" : "none";
        lbl.textContent = active ? "POWER \xB7 ON" : "POWER \xB7 OFF";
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
        <div class="d-toast" style="padding:7px 14px;border-radius:99px;background:#0D0D0F;color:#FAFAF8;font-size:12px;font-weight:600;opacity:0;transform:translateY(8px)">Command Palette Ready</div>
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
          cap.style.color = down > 0.5 ? "#3B9EFF" : "#0D0D0F";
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
        return `<div style="position:absolute;left:50%;top:50%;width:2px;height:8px;background:rgba(255,255,255,.26);transform:translate(-50%,-50%) rotate(${ang}deg) translateY(-88px)"></div>`;
      }).join("");
      el.innerHTML = `
      <div style="position:relative;width:240px;height:240px;display:flex;align-items:center;justify-content:center">
        ${ticks}
        <div class="d-knob" style="position:relative;width:136px;height:136px;border-radius:999px;background:radial-gradient(circle at 35% 30%,#343640,#17181E);border:1px solid rgba(255,255,255,.16);box-shadow:0 22px 44px rgba(0,0,0,.65),inset 0 2px 2px rgba(255,255,255,.18)">
          <div style="position:absolute;left:50%;top:16px;width:4px;height:22px;transform:translateX(-50%);border-radius:99px;background:#3B9EFF;box-shadow:0 0 10px rgba(59,158,255,.85)"></div>
        </div>
        <div class="d-db" style="position:absolute;bottom:6px;font-family:var(--font-mono);font-size:13px;font-weight:600;color:#FAFAF8">-12 dB</div>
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
        <div class="d-read" style="position:absolute;bottom:18px;font-family:var(--font-mono);font-size:13px;font-weight:700;color:#0D0D0F">0.0 VU</div>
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
            <circle cx="76" cy="76" r="64" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="3"/>
            <circle class="d-ring" cx="76" cy="76" r="64" fill="none" stroke="#3B9EFF" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="402" stroke-dashoffset="402" transform="rotate(-90 76 76)"/>
            <g class="d-iris" transform="translate(76,76)">
              ${[0, 60, 120, 180, 240, 300].map((a) => `<path class="d-bl" data-a="${a}" d="M 0 -10 L 34 -34 L 40 -6 Z" fill="rgba(250,250,248,0.88)" transform="rotate(${a})"/>`).join("")}
            </g>
            <path class="d-chk" d="M 52 78 L 69 95 L 102 60" fill="none" stroke="#10B981" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="90" stroke-dashoffset="90"/>
          </svg>
        </div>
        <div class="d-st" style="font-size:12px;font-weight:600;letter-spacing:.08em;color:#8E8E98">VERIFYING BIOMETRIC</div>
      </div>`;
      const ring = el.querySelector(".d-ring"), iris = el.querySelector(".d-iris"), blades = [...el.querySelectorAll(".d-bl")];
      const chk = el.querySelector(".d-chk"), st = el.querySelector(".d-st");
      return (T) => {
        const t = T % DUR4;
        const scan = openHoldClose(t, 0.4, 1.5, 4.3, 0.9);
        const ok = openHoldClose(t, 2.1, 0.55, 4.1, 0.45);
        ring.setAttribute("stroke-dashoffset", (402 * (1 - scan)).toFixed(1));
        ring.setAttribute("stroke", ok > 0.4 ? "#10B981" : "#3B9EFF");
        iris.style.opacity = clamp(1 - ok / 0.35);
        blades.forEach((b) => {
          const a = Number(b.dataset.a);
          const spread = lerp(0, 16, scan);
          b.setAttribute("transform", `rotate(${(a + scan * 42).toFixed(1)}) translate(${spread.toFixed(1)},0)`);
        });
        const chkP = clamp((ok - 0.42) / 0.58);
        chk.setAttribute("stroke-dashoffset", (90 * (1 - chkP)).toFixed(1));
        st.textContent = ok > 0.5 ? "UNLOCKED \xB7 FACE ID" : "VERIFYING BIOMETRIC";
        st.style.color = ok > 0.5 ? "#10B981" : "#8E8E98";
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
  vec3 bg = vec3(0.972, 0.975, 0.984);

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
      <div style="position:relative;width:560px;height:350px;display:flex;align-items:center;justify-content:center;background:#F8F9FB">
        <canvas class="d-orb-cvs" width="560" height="350" style="width:560px;height:350px;display:block"></canvas>
        <div class="d-orb-cap" style="position:absolute;bottom:24px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:8px;padding:5px 14px;border-radius:999px;background:rgba(255,255,255,0.88);border:1px solid rgba(13,13,15,0.08);font-size:12px;font-weight:500;color:#48484F;box-shadow:0 8px 20px -12px rgba(0,0,0,0.16)">
          <span class="d-orb-dot" style="width:7px;height:7px;border-radius:99px;background:#2563EB"></span>
          <span class="d-orb-lbl">Listening \xB7 Voice Fluid</span>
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
            ctx.fillStyle = "#F8F9FB";
            ctx.fillRect(0, 0, STAGE_W, STAGE_H);
            const e = 0.5 + 0.5 * Math.sin(T * 3.2);
            const r = mode === "before" ? e > 0.5 ? 105 : 95 : 98 + e * 12;
            const g = ctx.createRadialGradient(260, 145, 16, 280, 175, r);
            g.addColorStop(0, "#D8F1FF");
            g.addColorStop(0.55, "#3B9EFF");
            g.addColorStop(1, "#2563EB");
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
          lbl.textContent = mode === "before" ? "Flat stepped circle" : speechEnv > 0.62 ? "Speaking \xB7 Harmonic fluid" : "Listening \xB7 Voice Fluid";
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
      <div style="width:560px;height:350px;background:linear-gradient(150deg in oklch,#F7F1E4 0%,#EDE9FE 100%);display:flex;align-items:center;justify-content:center">
      <div style="width:452px;padding:18px 20px;border-radius:22px;background:#FFFFFF;box-shadow:0 0 0 1px rgba(79,70,229,0.08),0 24px 52px -22px rgba(46,16,101,0.22);display:flex;flex-direction:column;gap:12px">
        <div class="d-th-hdr" style="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;border-radius:12px;background:#F6F7FA;border:1px solid rgba(13,13,15,0.06)">
          <div style="display:flex;align-items:center;gap:8px;position:relative;overflow:hidden">
            <span class="d-th-dot" style="width:8px;height:8px;border-radius:99px;background:#4F46E5"></span>
            <span class="d-th-title" style="font-size:12.5px;font-weight:600;color:#18181B">Thinking for 2.4s</span>
            <span class="d-th-shimmer" style="position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgba(255,255,255,0.82),transparent);transform:translateX(-120%)"></span>
          </div>
          <span class="d-th-chev" style="font-size:12px;color:#71717A;transition:none;display:inline-block">\u25BE</span>
        </div>

        <div class="d-th-body" style="overflow:hidden;border-left:2px solid rgba(79,70,229,0.22);margin-left:14px;padding-left:14px;display:flex;flex-direction:column;gap:7px">
          <div class="d-step" style="font-size:12px;color:#52525B">1. Inspect shared element bounds via FLIP matrix</div>
          <div class="d-step" style="font-size:12px;color:#52525B">2. Lock GPU-only transform &amp; opacity compositing</div>
          <div class="d-step" style="font-size:12px;color:#52525B">3. Verify 60fps interruptible spring settle</div>
        </div>

        <div class="d-ans" style="padding:2px 4px;display:flex;flex-direction:column;gap:5px">
          <div style="font-size:13.5px;font-weight:600;color:#0D0D0F">Motion Continuity Plan Ready</div>
          <div style="font-size:12.5px;line-height:1.5;color:#52525B">Replaced stepped layout jumps with a 460ms spring fold so the answer settles calmly in place.</div>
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
        title.textContent = isThinking ? `Thinking \xB7 ${elapsed}s` : "Thought for 2.4s \xB7 3 steps";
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
      <div style="width:560px;height:350px;background:radial-gradient(circle at 80% 18%,#1E2B6B 0%,#0B1026 65%);display:flex;align-items:center;justify-content:center">
      <div style="position:relative;width:512px;height:296px;border-radius:22px;background:#FBF9F5;box-shadow:0 28px 60px -20px rgba(0,0,0,0.65);overflow:hidden">
        <!-- Left Chat Pane -->
        <div class="d-chat" style="position:absolute;top:0;left:0;bottom:0;padding:18px 18px;display:flex;flex-direction:column;gap:10px;border-right:1px solid transparent">
          <div style="font-size:11px;font-weight:600;color:#71717A;letter-spacing:0.02em">ASSISTANT</div>
          <div style="padding:9px 12px;border-radius:12px;background:#F4F5F8;font-size:12px;color:#27272A;line-height:1.45">
            Generated an interactive pricing shader component.
          </div>
          <div class="d-ghost-slot" style="height:88px;border-radius:12px;border:1px dashed rgba(79,70,229,0.22);background:rgba(79,70,229,0.03);display:flex;align-items:center;justify-content:center;font-size:11px;color:#6366F1;opacity:0">
            Open in Canvas \u2192
          </div>
        </div>

        <!-- Shared-Element Artifact Card -> Full Right Split Canvas -->
        <div class="d-art" style="position:absolute;border-radius:14px;background:#0F1117;border:1px solid rgba(79,70,229,0.34);box-shadow:0 18px 40px -20px rgba(79,70,229,0.35);overflow:hidden;display:flex;flex-direction:column">
          <div style="height:32px;padding:0 12px;border-bottom:1px solid rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:space-between;background:rgba(255,255,255,0.03)">
            <span style="display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:600;color:#F4F4F6">
              <span style="width:7px;height:7px;border-radius:99px;background:#818CF8"></span>
              PricingCard.tsx
            </span>
            <span class="d-art-tabs" style="font-family:var(--font-mono);font-size:10px;color:#A1A1AA">Preview \xB7 Code</span>
          </div>
          <div style="flex:1;padding:12px 14px;display:flex;flex-direction:column;justify-content:space-between;gap:8px">
            <div style="height:48px;border-radius:10px;background:linear-gradient(135deg in oklch,#FF5A36,#4F46E5);display:flex;align-items:center;padding:0 12px;color:#FFF;font-size:12px;font-weight:600">
              Pro Workspace \xB7 $20/mo
            </div>
            <div class="d-art-extra" style="display:flex;flex-direction:column;gap:6px;opacity:0">
              <div style="height:8px;width:78%;border-radius:99px;background:rgba(255,255,255,0.14)"></div>
              <div style="height:8px;width:54%;border-radius:99px;background:rgba(255,255,255,0.09)"></div>
              <div style="margin-top:8px;padding:7px 10px;border-radius:8px;background:rgba(129,140,248,0.16);border:1px solid rgba(129,140,248,0.32);font-family:var(--font-mono);font-size:10.5px;color:#C7D2FE">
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
      <div style="width:492px;border-radius:18px;background:#111218;border:1px solid rgba(255,255,255,0.11);box-shadow:0 24px 54px -22px rgba(0,0,0,0.75);overflow:hidden;font-family:var(--font-mono);font-size:11.8px;line-height:1.7">
        <div style="height:34px;padding:0 14px;border-bottom:1px solid rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:space-between;background:rgba(255,255,255,0.025)">
          <span style="color:#E4E4E7;font-size:11.5px;font-weight:600">motion-engine.ts</span>
          <button class="d-accept-btn" data-interactive="true" type="button" style="height:22px;padding:0 10px;border-radius:999px;border:1px solid rgba(16,185,129,0.45);background:rgba(16,185,129,0.16);color:#6EE7B7;font-family:inherit;font-size:10.5px;font-weight:600;cursor:pointer">
            Accept \u2318\u23CE
          </button>
        </div>
        <div style="padding:12px 0">
          <div style="padding:1px 16px;color:#71717A"> 12   export function settleCard(el: HTMLElement) {</div>
          <div class="d-del" style="padding:1px 16px;background:rgba(239,68,68,0.15);color:#FCA5A5;border-left:2px solid #EF4444;overflow:hidden"> 13 -   el.style.transition = 'all 0.3s linear';</div>
          <div class="d-add1" style="padding:1px 16px;background:rgba(16,185,129,0.15);color:#6EE7B7;border-left:2px solid #10B981"> 13 +   const dx = from.left - to.left;</div>
          <div class="d-add2" style="padding:1px 16px;background:rgba(16,185,129,0.15);color:#6EE7B7;border-left:2px solid #10B981"> 14 +   el.animate([{ transform: \`translateX(\${dx}px)\` },</div>
          <div class="d-add3" style="padding:1px 16px;background:rgba(16,185,129,0.15);color:#6EE7B7;border-left:2px solid #10B981"> 15 +     { transform: 'none' }], { easing: EASE_APPLE });</div>
          <div style="padding:1px 16px;color:#71717A"> 16   }</div>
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
        btn.textContent = acceptP > 0.5 ? "Applied \u2713" : "Accept \u2318\u23CE";
        btn.style.background = acceptP > 0.5 ? "rgba(16,185,129,0.28)" : "rgba(16,185,129,0.14)";
      };
    },
    // 9.5 Multi-Agent Swarm Topology
    "9.5"(el) {
      const uid = "sw-" + Math.random().toString(36).slice(2, 7);
      const workers = [
        { name: "Research", y: 66, col: "#38BDF8" },
        { name: "Design", y: 150, col: "#A78BFA" },
        { name: "Verify", y: 234, col: "#34D399" }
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
            <path d="M 118 150 C 168 150, 168 ${w.y}, 212 ${w.y}" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="2"/>
            <path d="M 322 ${w.y} C 368 ${w.y}, 368 150, 412 150" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="2"/>
            <circle class="d-pkt-in-${i}" r="4" fill="${w.col}"/>
            <circle class="d-pkt-out-${i}" r="4" fill="#34D399"/>
          `).join("")}
        </svg>

        <!-- Coordinator Node -->
        <div style="position:absolute;left:16px;top:120px;width:104px;height:60px;border-radius:16px;background:#161822;border:1px solid rgba(129,140,248,0.45);display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 12px 30px -14px rgba(99,102,241,0.5)">
          <div style="font-size:9.5px;font-family:var(--font-mono);color:#A5B4FC">COORD</div>
          <div style="font-size:12.5px;font-weight:600;color:#FFF">Planner</div>
        </div>

        <!-- 3 Parallel Specialist Workers -->
        ${workers.map((w, i) => `
          <div style="position:absolute;left:212px;top:${w.y - 26}px;width:112px;height:52px;border-radius:14px;background:#161822;border:1px solid rgba(255,255,255,0.13);padding:0 10px;display:flex;align-items:center;gap:9px">
            <svg width="32" height="32" viewBox="0 0 32 32" style="flex-shrink:0;transform:rotate(-90deg)">
              <circle cx="16" cy="16" r="${R}" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="2.5"/>
              <circle class="d-ring-${i}" cx="16" cy="16" r="${R}" fill="none" stroke="${w.col}" stroke-width="2.5" stroke-dasharray="${C}" stroke-dashoffset="${C}" stroke-linecap="round"/>
            </svg>
            <div>
              <div style="font-size:11.5px;font-weight:600;color:#F4F4F6">${w.name}</div>
              <div class="d-wstat-${i}" style="font-size:9.5px;font-family:var(--font-mono);color:#9CA3AF">idle</div>
            </div>
          </div>
        `).join("")}

        <!-- Shipped Output Node -->
        <div class="d-ship" style="position:absolute;left:412px;top:120px;width:98px;height:60px;border-radius:16px;background:#161822;border:1px solid rgba(255,255,255,0.14);display:flex;flex-direction:column;align-items:center;justify-content:center">
          <div style="font-size:9.5px;font-family:var(--font-mono);color:#6EE7B7">OUTPUT</div>
          <div class="d-ship-lbl" style="font-size:12.5px;font-weight:600;color:#FFF">Waiting</div>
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
          stat.textContent = prog <= 0 ? "queued" : prog < 1 ? `${Math.round(pe * 100)}%` : "done \u2713";
          stat.style.color = prog >= 1 ? "#34D399" : "#9CA3AF";
          const uOut = clamp((t - (2.8 + i * 0.14)) / 0.9, 0, 1);
          const [ox, oy] = cubicPt(mode === "before" ? uOut > 0.5 ? 1 : 0 : easeApple(uOut), 322, w.y, 368, w.y, 368, 150, 412, 150);
          pktOut.setAttribute("cx", ox);
          pktOut.setAttribute("cy", oy);
          pktOut.setAttribute("opacity", uOut > 0 && uOut < 1 ? Math.sin(uOut * Math.PI).toFixed(2) : "0");
        });
        const done = t >= 3.85 && t < 5.75;
        ship.style.borderColor = done ? "rgba(52,211,153,0.72)" : "rgba(255,255,255,0.14)";
        ship.style.boxShadow = done ? "0 0 28px -8px rgba(52,211,153,0.55)" : "none";
        shipLbl.textContent = done ? "Shipped \u2713" : t > 1.2 ? "Running\u2026" : "Waiting";
      };
    },
    // 9.6 Generative UI Tool-Call Morph (Sunlit Mediterranean Sky × Apricot in OKLCH)
    "9.6"(el) {
      el.innerHTML = `
      <div style="width:560px;height:350px;background:linear-gradient(135deg in oklch,#1D4ED8 0%,#38BDF8 48%,#FB923C 100%);display:flex;align-items:center;justify-content:center">
      <div class="d-gen-box" style="position:relative;overflow:hidden;background:rgba(255,255,255,0.92);backdrop-filter:blur(16px);box-shadow:inset 0 1px 0 rgba(255,255,255,0.95),0 26px 56px -18px rgba(15,23,42,0.42)">
        <!-- Compact Tool-Call Pill -->
        <div class="d-tool-pill" style="position:absolute;inset:0;padding:0 16px;display:flex;align-items:center;gap:9px;font-family:var(--font-mono);font-size:12px;color:#1D4ED8;font-weight:600;white-space:nowrap">
          <span style="width:8px;height:8px;border-radius:99px;background:#1D4ED8"></span>
          <span>get_weather("Tokyo")</span>
        </div>

        <!-- Expanded Generative UI Live Widget -->
        <div class="d-gen-widget" style="position:absolute;inset:0;padding:18px 20px;display:flex;flex-direction:column;justify-content:space-between;background:linear-gradient(145deg in oklch,#FFFFFF 0%,#EFF6FF 62%,#FFF7ED 100%)">
          <div style="display:flex;justify-content:space-between;align-items:flex-start">
            <div>
              <div style="font-size:11px;font-family:var(--font-mono);color:#1D4ED8;font-weight:600">TOKYO \xB7 LIVE WIDGET</div>
              <div style="font-size:34px;font-weight:600;letter-spacing:-0.04em;color:#0D0D0F;line-height:1.1;margin-top:2px">21\xB0C</div>
            </div>
            <div style="width:42px;height:42px;border-radius:999px;background:radial-gradient(circle at 34% 32%,#FDE047,#F97316 72%);box-shadow:0 10px 24px rgba(249,115,22,0.42)"></div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">
            ${[["14:00", "21\xB0"], ["16:00", "20\xB0"], ["18:00", "18\xB0"], ["20:00", "16\xB0"]].map(([hr, tp]) => `
              <div style="padding:7px 8px;border-radius:10px;background:rgba(255,255,255,0.88);box-shadow:0 2px 8px -4px rgba(15,23,42,0.12);text-align:center">
                <div style="font-size:10px;color:#71717A;font-family:var(--font-mono)">${hr}</div>
                <div style="font-size:13px;font-weight:600;color:#0D0D0F;margin-top:2px">${tp}</div>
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
  var DemoScheduler = class {
    constructor() {
      this.entries = /* @__PURE__ */ new Map();
      this.listeners = /* @__PURE__ */ new Set();
      this.slowMo = false;
      this.paused = false;
      this.virtualT = 0;
      this.lastNow = performance.now();
      this.rafId = null;
      this.io = new IntersectionObserver(
        (records) => {
          for (const rec of records) {
            const item = this.entries.get(rec.target);
            if (item) {
              item.visible = rec.isIntersecting;
              if (item.visible) {
                this.tickEntry(item);
              }
            }
          }
        },
        { rootMargin: "140px 0px" }
      );
      this.start();
    }
    onFrame(fn) {
      this.listeners.add(fn);
      return () => this.listeners.delete(fn);
    }
    getVirtualT() {
      return this.virtualT;
    }
    getLoopTime() {
      return (this.virtualT % LOOP_DURATION + LOOP_DURATION) % LOOP_DURATION;
    }
    setLoopTime(seconds) {
      const clamped = Math.max(0, Math.min(LOOP_DURATION - 1e-3, seconds));
      const baseLoops = Math.floor(this.virtualT / LOOP_DURATION) * LOOP_DURATION;
      this.virtualT = Math.max(0, baseLoops) + clamped;
      this.flushFrame();
    }
    flushFrame() {
      for (const item of this.entries.values()) {
        if (item.alwaysActive || item.visible) {
          this.tickEntry(item);
        }
      }
      const loopT = this.getLoopTime();
      for (const fn of this.listeners) {
        try {
          fn(loopT, this.virtualT);
        } catch {
        }
      }
    }
    tickEntry(item) {
      try {
        const t = item.mode === "before" && !CONTINUOUS_BEFORE_IDS.has(item.id) ? quantizeBeforeTime(this.virtualT) : this.virtualT;
        item.tick(t, item.mode);
      } catch (e) {
        console.warn(`Demo ${item.id} tick error:`, e);
      }
    }
    setSlowMo(flag) {
      this.slowMo = Boolean(flag);
    }
    setPaused(flag) {
      this.paused = Boolean(flag);
    }
    setWallMode(mode) {
      for (const item of this.entries.values()) {
        if (item.lockedMode) continue;
        item.mode = mode;
        item.stageEl.classList.toggle("mode-before", mode === "before");
        if (item.alwaysActive || item.visible) this.tickEntry(item);
      }
    }
    mount(id, container, { alwaysActive = false, mode = "after", lockedMode = false } = {}) {
      const factory = DEMO_MAP[id];
      if (!factory) {
        container.innerHTML = `<div style="font-size:13px;opacity:.5">Study ${id}</div>`;
        return () => {
        };
      }
      const stage = createScaledStage(container);
      if (mode === "before") stage.inner.classList.add("mode-before");
      const res = factory(stage.inner);
      const tick = typeof res === "function" ? res : res?.tick || (() => {
      });
      const demoDestroy = typeof res === "object" && typeof res?.destroy === "function" ? res.destroy : null;
      const entry = {
        id,
        tick,
        mode,
        lockedMode,
        stageEl: stage.inner,
        visible: alwaysActive,
        alwaysActive,
        destroy: () => {
          if (demoDestroy) demoDestroy();
          stage.destroy();
          container.innerHTML = "";
        }
      };
      this.entries.set(container, entry);
      if (!alwaysActive) this.io.observe(container);
      this.tickEntry(entry);
      return () => {
        if (!alwaysActive) this.io.unobserve(container);
        this.entries.delete(container);
        entry.destroy();
      };
    }
    start() {
      if (this.rafId !== null) return;
      this.lastNow = performance.now();
      const loop = (now) => {
        const dt = Math.min(0.05, Math.max(0, (now - this.lastNow) / 1e3));
        this.lastNow = now;
        if (!this.paused) {
          this.virtualT += dt * (this.slowMo ? 0.3 : 1);
        }
        this.flushFrame();
        this.rafId = requestAnimationFrame(loop);
      };
      this.rafId = requestAnimationFrame(loop);
    }
  };

  // continuity-craft-original/src/audio/foley.js
  var TactileFoley = class {
    constructor() {
      this.enabled = false;
      this.ctx = null;
      this.lastScrubAt = 0;
    }
    ensureContext() {
      if (!this.enabled) return null;
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        this.ctx = new AC();
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {
        });
      }
      return this.ctx;
    }
    setEnabled(flag) {
      this.enabled = Boolean(flag);
      if (this.enabled) {
        this.ensureContext();
        this.playToggle(true);
      }
    }
    // Ultra-crisp magnetic detent tick (stepper, pills, filters)
    playTick(pitch = 1280) {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(pitch, now);
      osc.frequency.exponentialRampToValueAtTime(pitch * 0.36, now + 0.022);
      gain.gain.setValueAtTime(1e-4, now);
      gain.gain.linearRampToValueAtTime(0.065, now + 2e-3);
      gain.gain.exponentialRampToValueAtTime(1e-4, now + 0.026);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.03);
    }
    // Dieter Rams mechanical switch damped clack
    playToggle(up = true) {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      const f0 = up ? 340 : 250;
      const f1 = up ? 140 : 96;
      osc.frequency.setValueAtTime(f0, now);
      osc.frequency.exponentialRampToValueAtTime(f1, now + 0.045);
      gain.gain.setValueAtTime(1e-4, now);
      gain.gain.linearRampToValueAtTime(0.11, now + 3e-3);
      gain.gain.exponentialRampToValueAtTime(1e-4, now + 0.05);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.055);
      this.playTick(up ? 1680 : 1140);
    }
    // PBT mechanical keycap thock
    playKeycap() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(78, now + 0.055);
      gain.gain.setValueAtTime(1e-4, now);
      gain.gain.linearRampToValueAtTime(0.13, now + 4e-3);
      gain.gain.exponentialRampToValueAtTime(1e-4, now + 0.062);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.07);
    }
    // Delicate optical glass harmonic chime (copy prompt, share link, Emotive Point)
    playChime() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      [880, 1318.5].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + i * 0.045);
        gain.gain.setValueAtTime(1e-4, now + i * 0.045);
        gain.gain.linearRampToValueAtTime(0.045, now + i * 0.045 + 8e-3);
        gain.gain.exponentialRampToValueAtTime(1e-4, now + i * 0.045 + 0.24);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.045);
        osc.stop(now + i * 0.045 + 0.26);
      });
    }
    // Rate-limited soft optical ratchet tick during timeline scrubbing
    playScrub() {
      const nowMs = performance.now();
      if (nowMs - this.lastScrubAt < 48) return;
      this.lastScrubAt = nowMs;
      this.playTick(1560);
    }
  };
  var foley = new TactileFoley();

  // continuity-craft-original/src/playground/live-playground.js
  var ITEMS = [
    {
      id: "glass",
      title: "Liquid Glass",
      titleZh: "\u6DB2\u6001\u73BB\u7483\u6298\u5C04",
      accent: "#0284C7",
      desc: "Convex SDF edge refraction with RGB dispersion and Fresnel rim light.",
      descZh: "\u5706\u89D2 SDF \u51F8\u9762\u8FB9\u7F18\u6298\u5C04\uFF0C\u53E0\u52A0\u5FAE\u8DDD RGB \u8272\u6563\u4E0E\u83F2\u6D85\u5C14\u73BB\u7483\u9AD8\u5149\u3002",
      island: "Refracting \xB7 60fps",
      islandZh: "\u6DB2\u6001\u5149\u5B66\u6298\u5C04 \xB7 60fps"
    },
    {
      id: "voice",
      title: "Voice Fluid Orb",
      titleZh: "AI \u8BED\u97F3\u6DB2\u6001\u7403",
      accent: "#4F46E5",
      desc: "Three layered fluid cloud octaves breathing naturally with acoustic energy.",
      descZh: "\u4E09\u5C42\u6D41\u4F53\u4E91\u96FE\u6CE2\u7EB9\uFF0C\u968F\u5B9E\u65F6\u8BED\u97F3\u80FD\u91CF\u67D4\u548C\u547C\u5438\u53D8\u5F62\u3002",
      island: "Listening \xB7 Harmonic",
      islandZh: "\u58F0\u7EB9\u6D41\u4F53\u547C\u5438\u4E2D"
    },
    {
      id: "diff",
      title: "Inline Code Diff",
      titleZh: "\u6D41\u5F0F\u4EE3\u7801 Diff",
      accent: "#059669",
      desc: "Deleted lines collapse smoothly while proposed lines sweep in with zero jump.",
      descZh: "\u5F85\u5220\u884C\u5E73\u6ED1\u6536\u5408\uFF0C\u65B0\u589E\u4EE3\u7801\u7FE1\u7FE0\u7EFF\u626B\u5165\uFF0C\u5468\u8FB9\u4EE3\u7801\u96F6\u8DF3\u52A8\u3002",
      island: "Diff Ready \xB7 0 Jump",
      islandZh: "Diff \u5C31\u7EEA \xB7 \u96F6\u8DF3\u52A8"
    }
  ];
  function mountLivePlayground(host, { getLang = () => "en" } = {}) {
    const state2 = {
      continuity: true,
      tab: "cards",
      // 'cards' | 'agent'
      selected: "glass",
      traceOpen: true,
      diffAccepted: false,
      tourRunning: false
    };
    let tourTimers = [];
    let islandTimer = null;
    host.innerHTML = `
    <div class="pg-wrap" id="pg-root">
      <div class="pg-hdr">
        <div class="pg-hdr-left">
          <div class="pg-eyebrow">
            <span class="pg-live-dot"></span>
            <span data-pg-i18n="eyebrow">LIVE PLAYGROUND</span>
          </div>
          <h2 class="pg-title" data-pg-i18n="title">Flip one switch. Feel the difference.</h2>
          <p class="pg-sub" data-pg-i18n="sub">
            Toggle between naive Default AI hard cuts and 60fps Continuity\u25CF physics across the same calm workspace.
          </p>
        </div>

        <div class="pg-master-deck">
          <div class="rams-master" id="pg-rams-switch" role="switch" aria-checked="true" tabindex="0" title="Toggle Continuity\u25CF vs Default AI">
            <div class="rams-master-top">
              <span class="rams-led on" id="pg-rams-led"></span>
              <span class="rams-status" id="pg-rams-status">CONTINUITY \xB7 ON</span>
            </div>
            <div class="rams-track">
              <span class="rams-lbl-off">AI</span>
              <span class="rams-lbl-on">\u25CF</span>
              <div class="rams-thumb">
                <span class="rams-groove"></span>
              </div>
            </div>
          </div>

          <button class="oai-btn pg-tour-btn" id="pg-tour-btn" type="button">
            <span>\u25B6</span>
            <span data-pg-i18n="tour">Auto-Compare</span>
          </button>
        </div>
      </div>

      <!-- Ultra-Clean Minimalist Workspace Frame -->
      <div class="pg-app continuity-on" id="pg-app">
        <div class="pg-app-bar">
          <!-- Centered Dynamic Island Live Pill -->
          <div class="pg-island" id="pg-island" aria-live="polite">
            <span class="pg-island-orb"></span>
            <span class="pg-island-txt" id="pg-island-txt">Continuity\u25CF \xB7 60fps</span>
            <span class="pg-island-bars" aria-hidden="true"><i></i><i></i><i></i></span>
          </div>

          <!-- Clean 2-Tab Elastic Segmented Control -->
          <div class="pg-seg" id="pg-seg" role="tablist">
            <div class="pg-seg-pill" id="pg-seg-pill"></div>
            <button class="pg-seg-btn active" data-pg-tab="cards" type="button" role="tab" data-pg-i18n="tabCards">Cards</button>
            <button class="pg-seg-btn" data-pg-tab="agent" type="button" role="tab" data-pg-i18n="tabAgent">Agent</button>
          </div>
        </div>

        <div class="pg-body">
          <!-- TAB 1: 3 Minimal Cards -> Expansive Shared Preview -->
          <div class="pg-view active" data-pg-view="cards">
            <div class="pg-ws-grid">
              <div class="pg-proj-list">
                ${ITEMS.map((it) => `
                  <button class="pg-proj-card${it.id === state2.selected ? " active" : ""}" data-pg-proj="${it.id}" type="button" style="--pr-col:${it.accent}">
                    <span class="pg-proj-dot"></span>
                    <div class="pg-proj-text">
                      <div class="pg-proj-title">${it.title}</div>
                      <div class="pg-proj-zh">${it.titleZh}</div>
                    </div>
                  </button>
                `).join("")}
              </div>

              <div class="pg-inspector" id="pg-inspector">
                <div class="pg-insp-hero" id="pg-insp-hero">
                  <div class="pg-insp-lens" aria-hidden="true"></div>
                  <h3 class="pg-insp-title" id="pg-insp-title">Liquid Glass</h3>
                </div>
                <p class="pg-insp-desc" id="pg-insp-desc">${ITEMS[0].desc}</p>
                <div class="pg-insp-foot">
                  <span class="pg-insp-mode-pill" id="pg-insp-mode-pill">\u25CF 60fps Spring Active</span>
                </div>
              </div>
            </div>
          </div>

          <!-- TAB 2: Single Unified AI Response Card (Thinking Fold + Inline Diff) -->
          <div class="pg-view" data-pg-view="agent">
            <div class="pg-unified-agent">
              <button class="pg-trace-hdr" id="pg-trace-toggle" type="button">
                <span class="pg-trace-left">
                  <span class="pg-trace-dot"></span>
                  <span id="pg-trace-lbl">Thought for 2.4s \xB7 3 steps</span>
                </span>
                <span class="pg-trace-chev" id="pg-trace-chev">\u25BE</span>
              </button>

              <div class="pg-trace-body open" id="pg-trace-body">
                <div class="pg-trace-inner">
                  <div>1. Measure shared-element bounds via FLIP matrix</div>
                  <div>2. Replace linear 300ms with spring(180, 22)</div>
                  <div>3. Keep layout shifts strictly at 0.000</div>
                </div>
              </div>

              <div class="pg-diff-card">
                <div class="pg-diff-hdr">
                  <span>transition.ts</span>
                  <button class="pg-diff-btn" id="pg-diff-accept" type="button">Accept \u2318\u23CE</button>
                </div>
                <div class="pg-diff-code">
                  <div class="pg-diff-del" id="pg-diff-del">-  el.style.transition = 'all 0.3s linear';</div>
                  <div class="pg-diff-add" id="pg-diff-add1">+  el.animate([{ transform: from }, { transform: 'none' }],</div>
                  <div class="pg-diff-add" id="pg-diff-add2">+    { duration: 480, easing: 'cubic-bezier(.32,.72,0,1)' });</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
    const appEl = host.querySelector("#pg-app");
    const ramsBtn = host.querySelector("#pg-rams-switch");
    const ramsLed = host.querySelector("#pg-rams-led");
    const ramsStatus = host.querySelector("#pg-rams-status");
    const segWrap = host.querySelector("#pg-seg");
    const segPill = host.querySelector("#pg-seg-pill");
    const islandEl = host.querySelector("#pg-island");
    const islandTxt = host.querySelector("#pg-island-txt");
    const inspector = host.querySelector("#pg-inspector");
    const tourBtn = host.querySelector("#pg-tour-btn");
    function updateSegPill() {
      const activeBtn = segWrap.querySelector(`.pg-seg-btn[data-pg-tab="${state2.tab}"]`);
      if (!activeBtn) return;
      segPill.style.width = `${activeBtn.offsetWidth}px`;
      segPill.style.transform = `translateX(${activeBtn.offsetLeft - 3}px)`;
    }
    function pulseIsland(msg, holdMs = 1500) {
      islandTxt.textContent = msg;
      islandEl.classList.add("expanded");
      clearTimeout(islandTimer);
      islandTimer = setTimeout(() => {
        islandEl.classList.remove("expanded");
        const isZh = getLang() === "zh";
        islandTxt.textContent = state2.continuity ? isZh ? "Continuity\u25CF \xB7 60fps" : "Continuity\u25CF \xB7 60fps" : isZh ? "\u666E\u901A AI \xB7 \u77AC\u79FB\u786C\u5207" : "Default AI \xB7 Stepped";
      }, holdMs);
    }
    function setContinuity(on, { silent = false } = {}) {
      state2.continuity = Boolean(on);
      appEl.classList.toggle("continuity-on", state2.continuity);
      appEl.classList.toggle("continuity-off", !state2.continuity);
      ramsBtn.setAttribute("aria-checked", String(state2.continuity));
      ramsBtn.classList.toggle("is-off", !state2.continuity);
      ramsLed.classList.toggle("on", state2.continuity);
      const isZh = getLang() === "zh";
      ramsStatus.textContent = state2.continuity ? isZh ? "CONTINUITY \xB7 \u5F00" : "CONTINUITY \xB7 ON" : isZh ? "\u666E\u901A AI \xB7 \u5173" : "DEFAULT AI \xB7 OFF";
      const modePill = host.querySelector("#pg-insp-mode-pill");
      if (modePill) {
        modePill.textContent = state2.continuity ? isZh ? "\u25CF 60fps \u7269\u7406\u8FDE\u7EED\u5DF2\u5F00\u542F" : "\u25CF 60fps Spring Active" : isZh ? "\u25CB \u666E\u901A AI \u77AC\u79FB\u786C\u5207" : "\u25CB Stepped Hard Cut";
      }
      if (!silent) {
        foley.playToggle(state2.continuity);
        pulseIsland(state2.continuity ? isZh ? "Continuity\u25CF \u7269\u7406\u5F15\u64CE\u5DF2\u5F00" : "Continuity\u25CF Physics On" : isZh ? "\u5DF2\u5207\u56DE\u666E\u901A AI \u786C\u5207" : "Switched to Default AI", 1400);
      }
    }
    function setTab(tabKey) {
      state2.tab = tabKey;
      segWrap.querySelectorAll(".pg-seg-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.pgTab === tabKey);
      });
      host.querySelectorAll(".pg-view").forEach((v) => {
        v.classList.toggle("active", v.dataset.pgView === tabKey);
      });
      updateSegPill();
      foley.playTick(1380);
    }
    function selectItem(itemId, { quiet = false } = {}) {
      const it = ITEMS.find((x) => x.id === itemId);
      if (!it) return;
      state2.selected = itemId;
      host.querySelectorAll(".pg-proj-card").forEach((c) => {
        c.classList.toggle("active", c.dataset.pgProj === itemId);
      });
      if (state2.continuity && !quiet) {
        inspector.classList.remove("morph-pop");
        void inspector.offsetWidth;
        inspector.classList.add("morph-pop");
      }
      const isZh = getLang() === "zh";
      host.querySelector("#pg-insp-hero").style.setProperty("--hero-col", it.accent);
      host.querySelector("#pg-insp-title").textContent = isZh ? `${it.title} \xB7 ${it.titleZh}` : it.title;
      host.querySelector("#pg-insp-desc").textContent = isZh ? it.descZh : it.desc;
      if (!quiet) {
        foley.playTick(1440);
        pulseIsland(isZh ? it.islandZh : it.island, 1200);
      }
    }
    function setTraceOpen(open) {
      state2.traceOpen = Boolean(open);
      host.querySelector("#pg-trace-body").classList.toggle("open", state2.traceOpen);
      host.querySelector("#pg-trace-chev").classList.toggle("closed", !state2.traceOpen);
      foley.playTick(state2.traceOpen ? 1420 : 1120);
    }
    function setDiffAccepted(accepted) {
      state2.diffAccepted = Boolean(accepted);
      host.querySelector("#pg-diff-del").classList.toggle("collapsed", state2.diffAccepted);
      host.querySelector("#pg-diff-add1").classList.toggle("settled", state2.diffAccepted);
      host.querySelector("#pg-diff-add2").classList.toggle("settled", state2.diffAccepted);
      const btn = host.querySelector("#pg-diff-accept");
      btn.textContent = state2.diffAccepted ? "Applied \u2713" : "Accept \u2318\u23CE";
      btn.classList.toggle("applied", state2.diffAccepted);
      if (state2.diffAccepted) foley.playChime();
      else foley.playTick(1160);
    }
    ramsBtn.addEventListener("click", () => setContinuity(!state2.continuity));
    ramsBtn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setContinuity(!state2.continuity);
      }
    });
    segWrap.querySelectorAll(".pg-seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => setTab(btn.dataset.pgTab));
    });
    host.querySelectorAll(".pg-proj-card").forEach((c) => {
      c.addEventListener("click", () => selectItem(c.dataset.pgProj));
    });
    host.querySelector("#pg-trace-toggle").addEventListener("click", () => setTraceOpen(!state2.traceOpen));
    host.querySelector("#pg-diff-accept").addEventListener("click", () => setDiffAccepted(!state2.diffAccepted));
    function stopTour() {
      tourTimers.forEach((id) => clearTimeout(id));
      tourTimers = [];
      state2.tourRunning = false;
      tourBtn.classList.remove("running");
      syncLang();
    }
    tourBtn.addEventListener("click", () => {
      if (state2.tourRunning) {
        stopTour();
        return;
      }
      state2.tourRunning = true;
      tourBtn.classList.add("running");
      const isZh = getLang() === "zh";
      tourBtn.innerHTML = `<span>\u25A0</span><span>${isZh ? "\u505C\u6B62" : "Stop"}</span>`;
      const seq = [
        [0, () => {
          setContinuity(false);
          setTab("cards");
          selectItem("glass", { quiet: true });
        }],
        [850, () => {
          selectItem("voice");
        }],
        [1800, () => {
          setTab("agent");
          setTraceOpen(true);
          setDiffAccepted(false);
        }],
        [2700, () => {
          setTraceOpen(false);
          setDiffAccepted(true);
        }],
        [3900, () => {
          setContinuity(true);
          setTab("cards");
          selectItem("glass", { quiet: true });
        }],
        [5e3, () => {
          selectItem("voice");
        }],
        [6100, () => {
          selectItem("diff");
        }],
        [7200, () => {
          setTab("agent");
          setTraceOpen(true);
          setDiffAccepted(false);
        }],
        [8300, () => {
          setTraceOpen(false);
          setDiffAccepted(true);
        }],
        [9600, () => {
          setTab("cards");
          selectItem("glass", { quiet: true });
          stopTour();
        }]
      ];
      seq.forEach(([ms, fn]) => {
        tourTimers.push(setTimeout(fn, ms));
      });
    });
    function syncLang() {
      const isZh = getLang() === "zh";
      const dict = {
        eyebrow: isZh ? "\u6574\u673A\u8BD5\u73A9\u53F0 \xB7 LIVE PLAYGROUND" : "LIVE PLAYGROUND",
        title: isZh ? "\u62E8\u52A8\u4E00\u679A\u603B\u5F00\u5173\uFF0C\u4EB2\u624B\u611F\u53D7\u624B\u611F\u5DEE\u8DDD\u3002" : "Flip one switch. Feel the difference.",
        sub: isZh ? "\u5728\u666E\u901A AI \u786C\u5207\u4E0E 60fps Continuity\u25CF \u7269\u7406\u8FDE\u7EED\u4E4B\u95F4\u4E00\u952E\u5207\u6362\uFF0C\u70B9\u70B9\u5361\u7247\u548C\u601D\u7EF4\u94FE\u5373\u53EF\u4F53\u4F1A\u3002" : "Toggle between naive Default AI hard cuts and 60fps Continuity\u25CF physics across the same calm workspace.",
        tour: isZh ? "\u81EA\u52A8\u5BF9\u6BD4" : "Auto-Compare",
        tabCards: isZh ? "\u5361\u7247" : "Cards",
        tabAgent: isZh ? "\u667A\u80FD\u4F53" : "Agent"
      };
      host.querySelectorAll("[data-pg-i18n]").forEach((el) => {
        if (dict[el.dataset.pgI18n]) el.textContent = dict[el.dataset.pgI18n];
      });
      const traceLbl = host.querySelector("#pg-trace-lbl");
      if (traceLbl) traceLbl.textContent = isZh ? "\u5DF2\u601D\u8003 2.4 \u79D2 \xB7 3 \u6B65\u63A8\u7406\uFF08\u70B9\u51FB\u6298\u53E0\uFF09" : "Thought for 2.4s \xB7 3 steps (click to fold)";
      if (!state2.tourRunning) {
        tourBtn.innerHTML = `<span>\u25B6</span><span data-pg-i18n="tour">${dict.tour}</span>`;
      }
      setContinuity(state2.continuity, { silent: true });
      selectItem(state2.selected, { quiet: true });
      requestAnimationFrame(updateSegPill);
    }
    const ro = new ResizeObserver(updateSegPill);
    ro.observe(segWrap);
    requestAnimationFrame(updateSegPill);
    syncLang();
    return {
      syncLang,
      setContinuity,
      setTab,
      destroy() {
        stopTour();
        ro.disconnect();
      }
    };
  }

  // continuity-craft-original/src/wall/prism-particles.js
  var SPECTRUM = [
    [234, 242, 255],
    // Optical Pure White-Silver
    [128, 184, 255],
    // Framer Sapphire Rim
    [54, 118, 255],
    // Electric Optical Cobalt
    [184, 206, 238]
    // Cool Platinum Mist
  ];
  function lerp2(a, b, t) {
    return a + (b - a) * t;
  }
  function sampleSpectrum(t) {
    const wrapped = (t % 1 + 1) % 1;
    const scaled = wrapped * SPECTRUM.length;
    const i0 = Math.floor(scaled) % SPECTRUM.length;
    const i1 = (i0 + 1) % SPECTRUM.length;
    const f = scaled - Math.floor(scaled);
    const c0 = SPECTRUM[i0];
    const c1 = SPECTRUM[i1];
    return [
      Math.round(lerp2(c0[0], c1[0], f)),
      Math.round(lerp2(c0[1], c1[1], f)),
      Math.round(lerp2(c0[2], c1[2], f))
    ];
  }
  function createGlowSprite(r, g, b, size = 64, mode = "spark") {
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const ctx = c.getContext("2d");
    const half = size / 2;
    const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
    if (mode === "bokeh") {
      grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.42)`);
      grad.addColorStop(0.45, `rgba(${r}, ${g}, ${b}, 0.22)`);
      grad.addColorStop(0.78, `rgba(${r}, ${g}, ${b}, 0.06)`);
      grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
    } else if (mode === "beam") {
      grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.14)`);
      grad.addColorStop(0.45, `rgba(${r}, ${g}, ${b}, 0.05)`);
      grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
    } else {
      grad.addColorStop(0, "rgba(255, 255, 255, 0.96)");
      grad.addColorStop(0.18, `rgba(${r}, ${g}, ${b}, 0.78)`);
      grad.addColorStop(0.48, `rgba(${r}, ${g}, ${b}, 0.18)`);
      grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    return c;
  }
  var cachedDarkroomGrainUrl = null;
  function getDarkroomGrainUrl() {
    if (cachedDarkroomGrainUrl) return cachedDarkroomGrainUrl;
    const size = 200;
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const ctx = c.getContext("2d");
    const img = ctx.createImageData(size, size);
    const data = img.data;
    let s = 1337;
    for (let i = 0; i < data.length; i += 4) {
      s = s * 1664525 + 1013904223 >>> 0;
      const v = s >>> 24;
      data[i] = v;
      data[i + 1] = v;
      data[i + 2] = v;
      data[i + 3] = 11;
    }
    ctx.putImageData(img, 0, 0);
    cachedDarkroomGrainUrl = `url("${c.toDataURL("image/png")}")`;
    return cachedDarkroomGrainUrl;
  }
  function mountWallParticles(canvas, hostEl) {
    if (!canvas) return { pulseAt: () => {
    }, destroy: () => {
    } };
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return { pulseAt: () => {
    }, destroy: () => {
    } };
    if (hostEl) {
      hostEl.style.setProperty("--darkroom-grain", getDarkroomGrainUrl());
    }
    const SPRITE_COUNT = 8;
    const midSprites = [];
    const bokehSprites = [];
    for (let i = 0; i < SPRITE_COUNT; i++) {
      const [r, g, b] = sampleSpectrum(i / SPRITE_COUNT);
      midSprites.push(createGlowSprite(r, g, b, 56, "spark"));
      bokehSprites.push(createGlowSprite(r, g, b, 128, "bokeh"));
    }
    const whiteCore = createGlowSprite(232, 240, 255, 40, "spark");
    const beamSprite = createGlowSprite(76, 138, 255, 256, "beam");
    let width = 1440;
    let height = 900;
    let dpr = 1;
    let rafId = 0;
    let destroyed = false;
    let startMs = performance.now();
    let lastMs = startMs;
    let lattice = [];
    const LATTICE_PITCH = 26;
    let farMotes = [];
    let midMotes = [];
    let foreBokeh = [];
    const pointer = {
      x: -9999,
      y: -9999,
      sx: 720,
      sy: 450,
      active: false,
      intensity: 0
    };
    const focusPool = { x: 720, y: 260, tx: 720, ty: 260, active: false };
    function seedFields() {
      lattice = [];
      const cols = Math.ceil(width / LATTICE_PITCH) + 1;
      const rows = Math.ceil(height / LATTICE_PITCH) + 1;
      const ox = (width - (cols - 1) * LATTICE_PITCH) * 0.5;
      const oy = (height - (rows - 1) * LATTICE_PITCH) * 0.5;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          lattice.push({ x: ox + c * LATTICE_PITCH, y: oy + r * LATTICE_PITCH });
        }
      }
      farMotes = [];
      for (let i = 0; i < 56; i++) {
        farMotes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vy: -(2.2 + Math.random() * 4.2),
          vx: (Math.random() - 0.5) * 2.5,
          size: 3.2 + Math.random() * 2.8,
          alpha: 0.14 + Math.random() * 0.16,
          phase: Math.random() * Math.PI * 2
        });
      }
      midMotes = [];
      for (let i = 0; i < 52; i++) {
        const hero = i % 6 === 0;
        midMotes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vy: -(6.5 + Math.random() * 9.5),
          vx: (Math.random() - 0.5) * 4.5,
          size: hero ? 1.85 + Math.random() * 0.75 : 1.05 + Math.random() * 0.65,
          glow: hero ? 22 + Math.random() * 10 : 11 + Math.random() * 7,
          spriteIdx: Math.floor(Math.random() * SPRITE_COUNT),
          phase: Math.random() * Math.PI * 2,
          twinkleSpd: 1.1 + Math.random() * 1.9,
          swayAmp: 5 + Math.random() * 9,
          hero
        });
      }
      foreBokeh = [];
      const anchors = [
        [0.14, 0.24],
        [0.86, 0.28],
        [0.24, 0.78],
        [0.82, 0.76]
      ];
      for (let i = 0; i < 4; i++) {
        foreBokeh.push({
          x: width * anchors[i][0] + (Math.random() - 0.5) * 80,
          y: height * anchors[i][1] + (Math.random() - 0.5) * 60,
          vx: (Math.random() - 0.5) * 4.2,
          vy: -(3.2 + Math.random() * 3.8),
          diameter: 64 + Math.random() * 42,
          alpha: 0.065 + Math.random() * 0.04,
          spriteIdx: i * 2 % SPRITE_COUNT,
          phase: Math.random() * Math.PI * 2
        });
      }
    }
    function resize() {
      const rect = hostEl ? hostEl.getBoundingClientRect() : { width: window.innerWidth, height: window.innerHeight };
      width = Math.max(320, Math.round(rect.width || window.innerWidth));
      height = Math.max(240, Math.round(rect.height || window.innerHeight));
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      pointer.sx = width * 0.5;
      pointer.sy = height * 0.45;
      seedFields();
    }
    function onPointerMove(e) {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    }
    function onPointerLeave() {
      pointer.active = false;
    }
    function render(nowMs) {
      if (destroyed) return;
      const dt = Math.min(0.05, Math.max(1e-3, (nowMs - lastMs) * 1e-3));
      lastMs = nowMs;
      const t = (nowMs - startMs) * 1e-3;
      if (pointer.active) {
        pointer.sx += (pointer.x - pointer.sx) * Math.min(1, dt * 8.5);
        pointer.sy += (pointer.y - pointer.sy) * Math.min(1, dt * 8.5);
        pointer.intensity += (1 - pointer.intensity) * Math.min(1, dt * 6);
      } else {
        pointer.intensity += (0 - pointer.intensity) * Math.min(1, dt * 2.5);
      }
      focusPool.x += (focusPool.tx - focusPool.x) * Math.min(1, dt * 2.4);
      focusPool.y += (focusPool.ty - focusPool.y) * Math.min(1, dt * 2.4);
      const normPx = (pointer.sx / Math.max(1, width) - 0.5) * 2;
      const normPy = (pointer.sy / Math.max(1, height) - 0.5) * 2;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";
      if (pointer.intensity > 0.02) {
        const d = 520;
        ctx.globalAlpha = 0.72 * pointer.intensity;
        ctx.drawImage(beamSprite, pointer.sx - d * 0.5, pointer.sy - d * 0.5, d, d);
      }
      const flashR = 230;
      const poolR = 175;
      for (let i = 0; i < lattice.length; i++) {
        const p = lattice[i];
        let lum = 0;
        if (pointer.intensity > 0.02) {
          const pd = Math.hypot(p.x - pointer.sx, p.y - pointer.sy);
          if (pd < flashR) {
            const f = 1 - pd / flashR;
            lum += f * f * 0.58 * pointer.intensity;
          }
        }
        if (focusPool.active) {
          const fd = Math.hypot(p.x - focusPool.x, p.y - focusPool.y);
          if (fd < poolR) {
            const f = 1 - fd / poolR;
            lum += f * f * 0.22;
          }
        }
        if (lum < 0.015) continue;
        const sz = 2.6 + lum * 3.8;
        ctx.globalAlpha = Math.min(0.72, lum);
        ctx.drawImage(whiteCore, p.x - sz * 0.5, p.y - sz * 0.5, sz, sz);
      }
      const farOx = -normPx * 6;
      const farOy = -normPy * 5;
      for (let i = 0; i < farMotes.length; i++) {
        const m = farMotes[i];
        m.y += m.vy * dt;
        m.x += m.vx * dt;
        if (m.y < -16) {
          m.y = height + 14;
          m.x = Math.random() * width;
        }
        if (m.x < -16) m.x = width + 14;
        if (m.x > width + 16) m.x = -14;
        const breath = 0.72 + 0.28 * Math.sin(t * 0.8 + m.phase);
        ctx.globalAlpha = m.alpha * breath;
        ctx.drawImage(whiteCore, m.x + farOx - m.size * 0.5, m.y + farOy - m.size * 0.5, m.size, m.size);
      }
      const midOx = -normPx * 18;
      const midOy = -normPy * 14;
      for (let i = 0; i < midMotes.length; i++) {
        const m = midMotes[i];
        m.y += m.vy * dt;
        m.x += (m.vx + Math.sin(t * 0.65 + m.phase) * m.swayAmp * 0.22) * dt;
        if (m.y < -28) {
          m.y = height + 24;
          m.x = Math.random() * width;
        }
        if (m.x < -28) m.x = width + 24;
        if (m.x > width + 28) m.x = -24;
        const dx = m.x + midOx;
        const dy = m.y + midOy;
        const twinkle = 0.58 + 0.42 * Math.sin(t * m.twinkleSpd + m.phase);
        const glowD = m.glow * (0.86 + 0.24 * twinkle);
        ctx.globalAlpha = (m.hero ? 0.8 : 0.54) * twinkle;
        ctx.drawImage(midSprites[m.spriteIdx], dx - glowD * 0.5, dy - glowD * 0.5, glowD, glowD);
        const coreD = m.size * 2.8;
        ctx.globalAlpha = Math.min(0.95, 0.64 + 0.3 * twinkle);
        ctx.drawImage(whiteCore, dx - coreD * 0.5, dy - coreD * 0.5, coreD, coreD);
        if (m.hero && twinkle > 0.74) {
          const arm = (4.5 + m.size * 2.6) * twinkle;
          ctx.strokeStyle = `rgba(226, 236, 248, ${(twinkle - 0.66) * 1.35})`;
          ctx.lineWidth = 0.75;
          ctx.beginPath();
          ctx.moveTo(dx - arm, dy);
          ctx.lineTo(dx + arm, dy);
          ctx.moveTo(dx, dy - arm);
          ctx.lineTo(dx, dy + arm);
          ctx.stroke();
        }
      }
      const foreOx = -normPx * 38;
      const foreOy = -normPy * 28;
      for (let i = 0; i < foreBokeh.length; i++) {
        const b = foreBokeh[i];
        b.x += (b.vx + Math.cos(t * 0.3 + b.phase) * 2.2) * dt;
        b.y += b.vy * dt;
        if (b.y < -b.diameter) {
          b.y = height + b.diameter * 0.6;
          b.x = Math.random() * width;
        }
        if (b.x < -b.diameter) b.x = width + b.diameter * 0.6;
        if (b.x > width + b.diameter) b.x = -b.diameter * 0.6;
        const bx = b.x + foreOx;
        const by = b.y + foreOy;
        const pulse = 0.8 + 0.2 * Math.sin(t * 0.55 + b.phase);
        ctx.globalAlpha = b.alpha * pulse;
        ctx.drawImage(bokehSprites[b.spriteIdx], bx - b.diameter * 0.5, by - b.diameter * 0.5, b.diameter, b.diameter);
      }
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(render);
    }
    resize();
    window.addEventListener("resize", resize);
    const target = hostEl || window;
    target.addEventListener("pointermove", onPointerMove, { passive: true });
    target.addEventListener("pointerleave", onPointerLeave, { passive: true });
    rafId = requestAnimationFrame(render);
    return {
      pulseAt(clientX, clientY) {
        const rect = canvas.getBoundingClientRect();
        focusPool.tx = clientX - rect.left;
        focusPool.ty = clientY - rect.top;
        focusPool.active = true;
      },
      destroy() {
        destroyed = true;
        if (rafId) cancelAnimationFrame(rafId);
        window.removeEventListener("resize", resize);
        target.removeEventListener("pointermove", onPointerMove);
        target.removeEventListener("pointerleave", onPointerLeave);
      }
    };
  }

  // continuity-craft-original/src/motion/site-continuity.js
  var SPRING_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
  function attachSharedPill(container, {
    itemSelector,
    activeSelector,
    axis = "x",
    pillClass = "shared-spring-pill",
    inset = 0
  } = {}) {
    if (!container) return { update: () => {
    }, destroy: () => {
    } };
    let pill = container.querySelector(`:scope > .${pillClass}`);
    if (!pill) {
      pill = document.createElement("span");
      pill.className = pillClass;
      pill.setAttribute("aria-hidden", "true");
      container.prepend(pill);
    }
    let prevRect = null;
    let stretchAnim = null;
    function measureRelative(el) {
      const cRect = container.getBoundingClientRect();
      const eRect = el.getBoundingClientRect();
      return {
        x: eRect.left - cRect.left + container.scrollLeft + inset,
        y: eRect.top - cRect.top + container.scrollTop + inset,
        w: Math.max(0, eRect.width - inset * 2),
        h: Math.max(0, eRect.height - inset * 2)
      };
    }
    function update({ immediate = false } = {}) {
      const activeEl = container.querySelector(activeSelector || `${itemSelector}.active`);
      if (!activeEl) {
        pill.style.opacity = "0";
        prevRect = null;
        return;
      }
      const r = measureRelative(activeEl);
      if (r.w <= 0 || r.h <= 0) return;
      if (immediate || !prevRect) {
        pill.style.transition = "none";
        pill.style.width = `${r.w}px`;
        pill.style.height = `${r.h}px`;
        pill.style.transform = `translate3d(${r.x}px, ${r.y}px, 0)`;
        pill.style.opacity = "1";
        void pill.offsetWidth;
        pill.style.transition = "";
      } else {
        const dist = axis === "y" ? Math.abs(r.y - prevRect.y) : Math.abs(r.x - prevRect.x);
        pill.style.width = `${r.w}px`;
        pill.style.height = `${r.h}px`;
        pill.style.transform = `translate3d(${r.x}px, ${r.y}px, 0)`;
        pill.style.opacity = "1";
        if (dist > 18 && typeof pill.animate === "function") {
          if (stretchAnim) stretchAnim.cancel();
          const stretch = Math.min(1.13, 1 + dist / 1400);
          const squash = 1 / Math.sqrt(stretch);
          const midScale = axis === "y" ? `scaleX(${squash.toFixed(3)}) scaleY(${stretch.toFixed(3)})` : `scaleX(${stretch.toFixed(3)}) scaleY(${squash.toFixed(3)})`;
          stretchAnim = pill.animate([
            { transform: `translate3d(${prevRect.x}px, ${prevRect.y}px, 0) scale(1, 1)` },
            { transform: `translate3d(${(prevRect.x + r.x) * 0.5}px, ${(prevRect.y + r.y) * 0.5}px, 0) ${midScale}`, offset: 0.42 },
            { transform: `translate3d(${r.x}px, ${r.y}px, 0) scale(1, 1)` }
          ], {
            duration: 340,
            easing: SPRING_EASE
          });
        }
      }
      prevRect = r;
    }
    const ro = typeof ResizeObserver === "function" ? new ResizeObserver(() => update({ immediate: true })) : null;
    if (ro) ro.observe(container);
    requestAnimationFrame(() => update({ immediate: true }));
    return {
      update,
      destroy() {
        if (ro) ro.disconnect();
        if (stretchAnim) stretchAnim.cancel();
      }
    };
  }
  function runFlipGridReflow(gridEl, mutateVisibilityFn) {
    if (!gridEl) {
      mutateVisibilityFn();
      return;
    }
    const tiles = Array.from(gridEl.querySelectorAll(".wall-tile"));
    const firstRects = /* @__PURE__ */ new Map();
    tiles.forEach((tile) => {
      if (!tile.classList.contains("is-filtered-out")) {
        firstRects.set(tile, tile.getBoundingClientRect());
      }
    });
    mutateVisibilityFn();
    const visibleNow = tiles.filter((t) => !t.classList.contains("is-filtered-out"));
    visibleNow.forEach((tile, idx) => {
      const last = tile.getBoundingClientRect();
      const first = firstRects.get(tile);
      if (first) {
        const dx = first.left - last.left;
        const dy = first.top - last.top;
        const sx = first.width > 0 ? first.width / Math.max(1, last.width) : 1;
        const sy = first.height > 0 ? first.height / Math.max(1, last.height) : 1;
        if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5 || Math.abs(sx - 1) > 0.01) {
          tile.animate([
            { transform: `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})` },
            { transform: "translate3d(0, 0, 0) scale(1, 1)" }
          ], {
            duration: 420,
            easing: SPRING_EASE
          });
        }
      } else {
        tile.animate([
          { opacity: 0, transform: "translate3d(0, 14px, 0) scale(0.92)" },
          { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" }
        ], {
          duration: 360,
          delay: Math.min(idx * 18, 180),
          easing: SPRING_EASE,
          fill: "backwards"
        });
      }
    });
  }
  function flyTileToStudio({
    tileEl,
    pattern,
    isZh,
    onMountTarget,
    onDismissOverlay
  }) {
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!tileEl || reduced) {
      onDismissOverlay();
      onMountTarget();
      return;
    }
    const first = tileEl.getBoundingClientRect();
    const isDark = pattern?.theme === "dark";
    const portal = document.createElement("div");
    portal.className = `flip-flight-portal ${isDark ? "is-dark" : "is-light"}`;
    portal.style.left = `${first.left}px`;
    portal.style.top = `${first.top}px`;
    portal.style.width = `${first.width}px`;
    portal.style.height = `${first.height}px`;
    portal.innerHTML = `
    <div class="flip-flight-badge">
      <span class="flip-flight-dot"></span>
      <span>${pattern.id} \xB7 ${isZh && pattern.titleZh ? pattern.titleZh : pattern.title}</span>
    </div>
    <div class="flip-flight-sheen"></div>
  `;
    document.body.appendChild(portal);
    onMountTarget();
    const studioCard = document.getElementById("studio-card");
    if (studioCard) {
      studioCard.scrollIntoView({ behavior: "instant", block: "center" });
      studioCard.style.opacity = "0";
    }
    onDismissOverlay();
    requestAnimationFrame(() => {
      const targetRect = studioCard ? studioCard.getBoundingClientRect() : {
        left: window.innerWidth * 0.22,
        top: 120,
        width: Math.min(960, window.innerWidth * 0.68),
        height: 540
      };
      const dx = targetRect.left - first.left;
      const dy = targetRect.top - first.top;
      const sx = targetRect.width / Math.max(1, first.width);
      const sy = targetRect.height / Math.max(1, first.height);
      const flight = portal.animate([
        {
          transform: "translate3d(0, 0, 0) scale(1, 1)",
          borderRadius: "15px",
          opacity: 1
        },
        {
          transform: `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`,
          borderRadius: "26px",
          opacity: 0.96
        }
      ], {
        duration: 460,
        easing: SPRING_EASE,
        fill: "forwards"
      });
      setTimeout(() => {
        if (studioCard) {
          studioCard.style.transition = "opacity 220ms ease-out";
          studioCard.style.opacity = "1";
        }
        portal.animate([{ opacity: 0.96 }, { opacity: 0 }], {
          duration: 180,
          easing: "ease-out",
          fill: "forwards"
        });
      }, 300);
      flight.onfinish = () => {
        setTimeout(() => {
          portal.remove();
          if (studioCard) {
            studioCard.style.transition = "";
            studioCard.style.opacity = "";
          }
        }, 160);
      };
    });
  }
  function setModalAnchorFromEvent(shellEl, triggerEl) {
    if (!shellEl) return;
    if (!triggerEl || typeof triggerEl.getBoundingClientRect !== "function") {
      shellEl.style.setProperty("--anchor-dx", "0px");
      shellEl.style.setProperty("--anchor-dy", "16px");
      return;
    }
    const t = triggerEl.getBoundingClientRect();
    const cx = window.innerWidth * 0.5;
    const cy = window.innerHeight * 0.5;
    const tx = t.left + t.width * 0.5;
    const ty = t.top + t.height * 0.5;
    const dx = Math.max(-340, Math.min(340, (tx - cx) * 0.55));
    const dy = Math.max(-260, Math.min(260, (ty - cy) * 0.55));
    shellEl.style.setProperty("--anchor-dx", `${Math.round(dx)}px`);
    shellEl.style.setProperty("--anchor-dy", `${Math.round(dy)}px`);
  }

  // continuity-craft-original/src/main.js
  var EDITION_META = {
    "1.0": {
      short: "Spatial",
      shortZh: "\u7A7A\u95F4\u8FDE\u7EED",
      color: "#2563EB",
      wash: "rgba(37, 99, 235, 0.085)",
      glow: "rgba(37, 99, 235, 0.22)",
      ambient: "rgba(37, 99, 235, 0.11)",
      law: "FLIP Transform \xB7 0 Layout Shift"
    },
    "2.0": {
      short: "State",
      shortZh: "\u6D41\u4F53\u53D8\u5F62",
      color: "#7C3AED",
      wash: "rgba(124, 58, 237, 0.085)",
      glow: "rgba(124, 58, 237, 0.22)",
      ambient: "rgba(124, 58, 237, 0.105)",
      law: "Shared Container \xB7 Fluid Morph"
    },
    "3.0": {
      short: "Tactile",
      shortZh: "\u89E6\u611F\u7269\u7406",
      color: "#EA580C",
      wash: "rgba(234, 88, 12, 0.085)",
      glow: "rgba(234, 88, 12, 0.22)",
      ambient: "rgba(234, 88, 12, 0.10)",
      law: "Spring RK4 \xB7 Rubber-Band Damping"
    },
    "4.0": {
      short: "Precision",
      shortZh: "\u7CBE\u5BC6\u6392\u7248",
      color: "#059669",
      wash: "rgba(5, 150, 105, 0.085)",
      glow: "rgba(5, 150, 105, 0.2)",
      ambient: "rgba(5, 150, 105, 0.10)",
      law: "Tabular Numerals \xB7 Zero Jitter"
    },
    "5.0": {
      short: "Optics",
      shortZh: "\u5B9E\u65F6\u5149\u5B66",
      color: "#0284C7",
      wash: "rgba(2, 132, 199, 0.085)",
      glow: "rgba(14, 165, 233, 0.24)",
      ambient: "rgba(14, 165, 233, 0.12)",
      law: "GLSL ES 3.00 \xB7 SDF Refraction"
    },
    "6.0": {
      short: "Acoustic",
      shortZh: "\u58F0\u666F\u6C1B\u56F4",
      color: "#DB2777",
      wash: "rgba(219, 39, 119, 0.085)",
      glow: "rgba(219, 39, 119, 0.2)",
      ambient: "rgba(219, 39, 119, 0.10)",
      law: "Harmonic Envelope \xB7 Phase Sync"
    },
    "7.0": {
      short: "Desktop",
      shortZh: "\u684C\u9762\u5149\u6807",
      color: "#D97706",
      wash: "rgba(217, 119, 6, 0.09)",
      glow: "rgba(217, 119, 6, 0.2)",
      ambient: "rgba(217, 119, 6, 0.10)",
      law: "Magnetic Inertia \xB7 Spatial Focus"
    },
    "8.0": {
      short: "Hardware",
      shortZh: "\u5DE5\u4E1A\u786C\u4EF6",
      color: "#DC2626",
      wash: "rgba(220, 38, 38, 0.085)",
      glow: "rgba(220, 38, 38, 0.22)",
      ambient: "rgba(220, 38, 38, 0.10)",
      law: "Machined Detents \xB7 Tactile LEDs"
    },
    "9.0": {
      short: "AI Agent",
      shortZh: "AI \u667A\u80FD\u4F53",
      color: "#4F46E5",
      wash: "rgba(79, 70, 229, 0.09)",
      glow: "rgba(99, 102, 241, 0.25)",
      ambient: "rgba(79, 70, 229, 0.115)",
      law: "Agentic Continuity \xB7 Live Reasoning"
    }
  };
  var ANCHOR_PICKS = [
    { id: "9.1", label: "Voice Fluid Orb", labelZh: "AI \u8BED\u97F3\u6DB2\u6001\u7403" },
    { id: "5.1", label: "Liquid Glass", labelZh: "\u6DB2\u6001\u73BB\u7483" },
    { id: "9.5", label: "Agent Swarm", labelZh: "\u591A\u667A\u80FD\u4F53\u62D3\u6251" },
    { id: "5.3", label: "Elastic Wire", labelZh: "\u8282\u70B9\u8FDE\u7EBF" },
    { id: "2.1", label: "Dynamic Island", labelZh: "\u7075\u52A8\u5C9B" },
    { id: "8.1", label: "Dieter Rams", labelZh: "\u535A\u6717\u5F00\u5173" }
  ];
  var SCENARIO_FILTERS = [
    { key: "all", label: "All 56", labelZh: "\u5168\u90E8 56", ids: null },
    { key: "ai-agent", label: "AI Agent (9.0)", labelZh: "AI \u667A\u80FD\u4F53\u65B0\u54C1", ids: ["9.1", "9.2", "9.3", "9.4", "9.5", "9.6"] },
    { key: "interactive", label: "Interactive", labelZh: "\u53EF\u76F4\u63A5\u4EA4\u4E92", ids: Object.keys(INTERACTIVE_HINTS) },
    { key: "ai-chat", label: "AI Chat Pack", labelZh: "AI \u5BF9\u8BDD\u7EC4\u5408\u5305", ids: ["9.1", "9.2", "9.3", "9.6", "2.5", "2.1", "5.1"] },
    { key: "saas", label: "SaaS & IDE", labelZh: "SaaS / IDE \u5305", ids: ["9.4", "9.5", "1.1", "1.4", "4.1", "5.3", "7.3"] },
    { key: "mobile", label: "Mobile & iOS", labelZh: "\u79FB\u52A8\u7AEF / iOS \u5305", ids: ["1.2", "1.3", "2.1", "2.2", "3.2", "3.3", "8.1"] }
  ];
  var WALL_ISLAND_FILTERS = [
    { key: "all", label: "All 36", labelZh: "\u5168\u90E8 36", ids: null },
    { key: "agent", label: "AI Agent", labelZh: "AI \u667A\u80FD\u4F53", ids: ["9.1", "9.2", "9.3", "9.4", "9.5", "9.6", "5.3", "2.1"] },
    { key: "optics", label: "Optics", labelZh: "\u6DB2\u6001\u5149\u5B66", ids: ["5.1", "9.1", "5.3", "3.4", "1.1", "6.1"] },
    { key: "tactile", label: "Tactile", labelZh: "\u7269\u7406\u89E6\u611F", ids: ["3.3", "3.4", "1.4", "1.7", "2.4", "3.1", "3.2", "3.5", "3.6", "1.2", "1.3", "1.6"] },
    { key: "hardware", label: "Hardware", labelZh: "\u5DE5\u4E1A\u786C\u4EF6", ids: ["8.1", "8.2", "8.3", "8.4", "2.4", "1.5", "6.4", "7.1"] }
  ];
  var state = {
    activeId: "5.3",
    lang: "en",
    // 'en' | 'zh'
    studioMode: "after",
    // 'after' | 'before' | 'compare'
    filterKey: "all",
    wallCategory: "all",
    wallQuery: "",
    wallSearching: false,
    slowMo: false,
    paused: false,
    soundOn: false,
    skillOpen: false,
    skillTab: "download"
  };
  var scheduler = new DemoScheduler();
  var studioCleanups = [];
  var galleryCleanups = [];
  var wallCleanups = [];
  var wallAuroraTimer = null;
  var wallParticlesCtrl = null;
  var wallCloseTimer = null;
  var playgroundCtrl = null;
  var toastTimer = null;
  var searchHighlightIdx = -1;
  var sharedPills = {};
  function editionMeta(ed) {
    return EDITION_META[ed] || EDITION_META["5.0"];
  }
  function applyActiveEditionTheme(ed) {
    const root = document.documentElement;
    root.style.setProperty("--active-accent", "#2E6BFF");
    root.style.setProperty("--active-accent-hi", "#7DB3FF");
    root.style.setProperty("--active-wash", "rgba(46, 107, 255, 0.14)");
    root.style.setProperty("--active-glow", "rgba(46, 107, 255, 0.44)");
  }
  function hydrateFromURL() {
    try {
      const params = new URLSearchParams(window.location.search);
      const study = params.get("study");
      const mode = params.get("mode");
      const lang = params.get("lang");
      const pack = params.get("pack");
      if (study && PATTERNS.some((p) => p.id === study)) state.activeId = study;
      if (mode && ["after", "before", "compare"].includes(mode)) state.studioMode = mode;
      if (lang && ["en", "zh"].includes(lang)) state.lang = lang;
      if (pack && SCENARIO_FILTERS.some((f) => f.key === pack)) state.filterKey = pack;
    } catch {
    }
  }
  function syncURL() {
    try {
      const wallOpen = document.getElementById("wall-overlay")?.classList.contains("open");
      const params = new URLSearchParams();
      if (!wallOpen) params.set("study", state.activeId);
      if (state.studioMode !== "after") params.set("mode", state.studioMode);
      if (state.lang !== "en") params.set("lang", state.lang);
      if (state.filterKey !== "all") params.set("pack", state.filterKey);
      const qs = params.toString();
      const nextUrl = `${window.location.pathname}${qs ? "?" + qs : ""}${window.location.hash}`;
      window.history.replaceState(null, "", nextUrl);
    } catch {
    }
  }
  function showToast(msg) {
    const el = document.getElementById("site-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
  }
  async function copyText(text, label) {
    foley.playChime();
    try {
      await navigator.clipboard.writeText(text);
      showToast(state.lang === "zh" ? `\u5DF2\u590D\u5236 ${label}` : `Copied ${label}`);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.cssText = "position:fixed;opacity:0;pointer-events:none";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(state.lang === "zh" ? `\u5DF2\u590D\u5236 ${label}` : `Copied ${label}`);
    }
  }
  function downloadSkillFile() {
    foley.playChime();
    const md = buildSkillMarkdown(state.lang);
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = state.lang === "zh" ? "SKILL.zh-CN.md" : "SKILL.md";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(state.lang === "zh" ? `\u5DF2\u4E0B\u8F7D ${a.download}` : `Downloaded ${a.download}`);
  }
  function evalStudyCurve(pattern, loopT) {
    const curve = (pattern?.curve || "").toLowerCase();
    if (curve.includes("glsl") || curve.includes("sine") || curve.includes("harmonic") || pattern?.edition === "5.0" || pattern?.edition === "6.0" || pattern?.id === "9.1") {
      const ph = loopT / LOOP_DURATION * Math.PI * 2;
      return 0.5 + 0.44 * Math.sin(ph);
    }
    if (curve.includes("spring") || curve.includes("1.22") || curve.includes("rk4") || pattern?.edition === "3.0" || pattern?.edition === "8.0") {
      if (loopT < 0.75) return 0;
      if (loopT < 1.55) return easeSpring((loopT - 0.75) / 0.8) * 0.86;
      if (loopT < 3.65) return 0.86;
      if (loopT < 4.4) return (1 - easeSpring((loopT - 3.65) / 0.75)) * 0.86;
      return 0;
    }
    return openHoldClose(loopT, 0.75, 0.85, 3.65, 0.75) * 0.92;
  }
  function renderOscilloscopePaths(pattern) {
    const contPath = document.getElementById("osc-cont-path");
    const defPath = document.getElementById("osc-def-path");
    if (!contPath || !defPath) return;
    const W = 320;
    const H = 48;
    const padY = 6;
    const steps = 96;
    const ptsCont = [];
    const ptsDef = [];
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const t = u * LOOP_DURATION;
      const x = (u * W).toFixed(1);
      const yCont = (H - padY - evalStudyCurve(pattern, t) * (H - padY * 2)).toFixed(1);
      const tDef = quantizeBeforeTime(t);
      const yDef = (H - padY - evalStudyCurve(pattern, tDef) * (H - padY * 2)).toFixed(1);
      ptsCont.push(`${i === 0 ? "M" : "L"} ${x} ${yCont}`);
      ptsDef.push(`${i === 0 ? "M" : "L"} ${x} ${yDef}`);
    }
    contPath.setAttribute("d", ptsCont.join(" "));
    defPath.setAttribute("d", ptsDef.join(" "));
  }
  function updateLiveTelemetry(loopT) {
    const pct = loopT / LOOP_DURATION * 100;
    const fill = document.getElementById("scrubber-fill");
    const thumb = document.getElementById("scrubber-thumb");
    const clock = document.getElementById("scrubber-clock");
    if (fill) fill.style.width = `${pct.toFixed(2)}%`;
    if (thumb) thumb.style.left = `${pct.toFixed(2)}%`;
    if (clock) clock.textContent = `${loopT.toFixed(2)}s / 6.0s`;
    const p = PATTERNS.find((x) => x.id === state.activeId);
    const bead = document.getElementById("osc-bead");
    const halo = document.getElementById("osc-bead-halo");
    const guide = document.getElementById("osc-playhead");
    const readout = document.getElementById("osc-readout");
    if (p && bead && halo && guide) {
      const W = 320;
      const H = 48;
      const padY = 6;
      const u = loopT / LOOP_DURATION;
      const val = evalStudyCurve(p, loopT);
      const cx = (u * W).toFixed(1);
      const cy = (H - padY - val * (H - padY * 2)).toFixed(1);
      bead.setAttribute("cx", cx);
      bead.setAttribute("cy", cy);
      halo.setAttribute("cx", cx);
      halo.setAttribute("cy", cy);
      guide.setAttribute("x1", cx);
      guide.setAttribute("x2", cx);
      if (readout) readout.textContent = `t=${loopT.toFixed(2)}s \xB7 y=${val.toFixed(2)}`;
    }
  }
  function renderShell() {
    const app = document.getElementById("app");
    app.innerHTML = `
    <!-- Mobile Compact Header -->
    <header class="mobile-top">
      <a class="rail-brand" href="#top">
        <span class="rail-orb"></span>
        <span>Continuity</span>
      </a>
      <div style="display:flex;gap:6px">
        <button class="oai-btn" id="mob-lang" type="button">EN / \u4E2D\u6587</button>
        <button class="oai-btn primary" id="mob-skill" type="button">Install Skill</button>
      </div>
    </header>

    <div class="oai-shell" id="top">
      <!-- Fixed Warm-Stone Editorial Navigation Rail (Zero Rainbow Dots) -->
      <aside class="left-rail" aria-label="Archive navigation">
        <div>
          <a class="rail-brand" href="#top" id="brand-home">
            <span class="rail-orb"></span>
            <span>Continuity</span>
          </a>

          <nav class="rail-nav-group" id="rail-group-explore">
            <div class="rail-section-lbl" id="lbl-explore">Explore</div>
            <a class="rail-link active" href="#studio" data-rail="studio">
              <span class="rail-link-l">
                <span class="rail-dot"></span>
                <span id="nav-studio-txt">Live Studio</span>
              </span>
              <span class="rail-num">60fps</span>
            </a>
            <a class="rail-link" href="#playground" data-rail="playground">
              <span class="rail-link-l">
                <span class="rail-dot"></span>
                <span id="nav-pg-txt">Playground</span>
              </span>
              <span class="rail-num">APP</span>
            </a>
            <button class="rail-link" id="open-wall-btn" type="button">
              <span class="rail-link-l">
                <span class="rail-dot"></span>
                <span id="nav-wall-txt">6\xD76 Matrix</span>
              </span>
              <span class="rail-num">36</span>
            </button>
            <a class="rail-link" href="#chapters" data-rail="all">
              <span class="rail-link-l">
                <span class="rail-dot"></span>
                <span id="nav-all-txt">All Specimens</span>
              </span>
              <span class="rail-num">56</span>
            </a>
          </nav>

          <nav class="rail-nav-group" id="rail-group-editions">
            <div class="rail-section-lbl" id="lbl-editions">Editions</div>
            ${CHAPTERS.map((ch) => {
      const m = editionMeta(ch.id);
      return `
              <a class="rail-link" href="#chapter-${ch.id}" data-rail-ch="${ch.id}">
                <span class="rail-link-l">
                  <span class="rail-dot"></span>
                  <span data-ed-short="${ch.id}">${m.short}</span>
                </span>
                <span class="rail-num">${ch.id}</span>
              </a>
            `;
    }).join("")}
          </nav>
        </div>

        <div class="rail-bottom">
          <div class="rail-util-row">
            <button class="oai-btn" id="rail-lang" type="button" style="padding:0 10px;font-size:12px">EN / \u4E2D\u6587</button>
            <button class="oai-btn" id="rail-sound" type="button" style="padding:0 10px;font-size:12px" title="Toggle procedural hardware foley">
              <span class="sound-dot"></span>
              <span id="sound-lbl">Sound</span>
            </button>
          </div>
          <button class="oai-btn primary full" id="rail-skill" type="button">Install Skill</button>
        </div>
      </aside>

      <!-- Main Pitch-Black Framer Optical Theater Canvas -->
      <main class="oai-canvas">
        <div class="oai-inner">
          <!-- Swiss Monograph Editorial Opening -->
          <section class="calm-opening">
            <div class="opening-spec-strip">
              <span class="spec-crosshair" aria-hidden="true">+</span>
              <span class="opening-eyebrow-txt" id="eyebrow-txt">MONOGRAPH NO. 01\u201309 \xB7 56 LIVE SPECIMENS \xB7 60FPS NATIVE</span>
              <span class="spec-rule-line" aria-hidden="true"></span>
              <span class="spec-meta-coord">WEBGL2 / CANVAS / FLIP</span>
              <span class="spec-crosshair" aria-hidden="true">+</span>
            </div>

            <h1 class="opening-headline">
              <span class="hl-line">Motion that</span>
              <span class="hl-line">feels<span class="emotive-point-inline" id="emotive-orb" title="Click for a surprise study"></span>inevitable.</span>
            </h1>

            <div class="opening-sub-grid">
              <p class="opening-sub">
                Fifty-six live interface continuity specimens\u2014including AI Agent native UI\u2014built in pure WebGL2, Canvas, SVG, and CSS. Compare Default AI against Continuity\u25CF side-by-side, scrub frame-by-frame, and copy production prompts.
              </p>
              <p class="opening-sub-zh">
                56 \u9879\u539F\u751F\u7EAF\u4EE3\u7801 60fps \u4EA4\u4E92\u8FDE\u7EED\u6027\u6807\u672C\uFF08\u542B AI Agent \u6DB2\u6001\u7403 / \u601D\u7EF4\u94FE / \u751F\u6210\u5F0F\u5361\u7247 / \u6D41\u5F0F Diff\uFF09\u2014\u2014\u96F6\u5F55\u5C4F\uFF0C\u53CC\u5C4F\u540C\u9891\u5BF9\u7167\uFF0C\u9010\u5E27\u6413\u6761\u3002
              </p>
            </div>

            <div class="opening-tools-row">
              <div class="search-bar-row">
                <span class="oai-search-icon" aria-hidden="true">\u2315</span>
                <input
                  class="oai-search-box"
                  id="study-search"
                  type="search"
                  autocomplete="off"
                  placeholder="Search 56 studies (e.g. voice orb, liquid glass, \u601D\u7EF4\u94FE, Diff, Nothing)..."
                />
                <span class="search-kbd-hint" aria-hidden="true">\u2318K</span>
                <div class="search-results-pop" id="search-results" role="listbox"></div>
              </div>

              <!-- Monochrome Tactile Quick-Jump Index Chips -->
              <div class="anchor-pills-row" id="anchor-pills" role="group" aria-label="Featured studies">
                ${ANCHOR_PICKS.map((pick) => `
                  <button
                    class="anchor-chip${pick.id === state.activeId ? " active" : ""}"
                    data-pick-id="${pick.id}"
                    type="button"
                  >
                    <span class="anchor-chip-idx">${pick.id}</span>
                    <span data-pick-lbl="${pick.id}">${pick.label}</span>
                  </button>
                `).join("")}
              </div>
            </div>
          </section>

          <!-- Framer Pitch-Black Optical Theater + Localized Cobalt Rim Frame -->
          <section class="studio-section" id="studio">
            <div class="studio-viewport-card" id="studio-card">
              <div class="studio-stage-shell">
                <div class="studio-theater-glow" aria-hidden="true"></div>

                <div class="studio-top-bar">
                  <div class="studio-top-left">
                    <button class="studio-back-matrix" id="studio-back-matrix" type="button" title="Return to 6\xD76 Luminous Matrix">
                      <span>\u2190</span>
                      <span id="studio-back-matrix-txt">6\xD76 Matrix</span>
                    </button>
                    <div class="studio-badge">
                      <span class="blue-dot"></span>
                      <span id="studio-badge-txt">5.3 \xB7 Real-Time Optics</span>
                    </div>
                  </div>
                  <div class="studio-mode-group" id="studio-mode-group" role="group" aria-label="Studio playback mode">
                    <button class="mode-pill active" data-studio-mode="after" type="button">Continuity</button>
                    <button class="mode-pill" data-studio-mode="before" type="button">Default AI</button>
                    <button class="mode-pill" data-studio-mode="compare" type="button">Compare</button>
                    <button class="mode-pill mode-pill-slow" id="studio-slowmo" type="button">0.3\xD7</button>
                  </div>
                </div>

                <div class="studio-optical-frame">
                  <div class="studio-live-area" id="studio-live-area"></div>
                </div>
              </div>

              <!-- Docked Precision Transport Bar (Play/Pause + Synced Timeline Scrubber + Share Link) -->
              <div class="studio-transport">
                <div class="transport-left">
                  <button class="transport-play-btn" id="studio-play-btn" type="button" aria-label="Play or pause" title="Play / Pause (Space)">\u275A\u275A</button>
                  <div class="transport-stepper">
                    <button class="step-btn" id="studio-prev" type="button" aria-label="Previous study">\u2039</button>
                    <span id="studio-bottom-title">5.1 WebGL2 Liquid Glass Lens</span>
                    <button class="step-btn" id="studio-next" type="button" aria-label="Next study">\u203A</button>
                  </div>
                </div>

                <div class="transport-scrubber-wrap">
                  <div class="scrubber-track" id="studio-scrubber" role="slider" aria-label="Timeline scrubber" aria-valuemin="0" aria-valuemax="6" aria-valuenow="0">
                    <div class="scrubber-rail">
                      <div class="scrubber-fill" id="scrubber-fill"></div>
                      <div class="scrubber-thumb" id="scrubber-thumb"></div>
                    </div>
                  </div>
                  <span class="scrubber-clock" id="scrubber-clock">0.00s / 6.0s</span>
                </div>

                <button class="transport-share-btn" id="studio-share-btn" type="button" title="Copy deep link to this study">
                  <span>\u2197</span>
                  <span id="share-btn-txt">Share</span>
                </button>
              </div>
            </div>

            <!-- Clean 2-Column OpenAI Spec Strip + Live Physics Curve Oscilloscope -->
            <div class="studio-spec-strip">
              <div class="spec-pane">
                <div class="spec-pane-hdr">
                  <span class="spec-pane-lbl">
                    <span class="spec-lbl-dot"></span>
                    <span id="spec-title-lbl">AI Prompt \xB7 5.1 WebGL2 Liquid Glass Lens</span>
                  </span>
                  <button class="oai-btn" id="spec-lang-btn" type="button" style="height:28px;padding:0 10px;font-size:11.5px">EN / \u4E2D\u6587</button>
                </div>
                <p class="spec-prompt-text" id="spec-prompt"></p>
                <div class="spec-pane-foot">
                  <div class="spec-meta-tags" id="spec-meta"></div>
                  <button class="oai-btn primary" id="spec-copy-prompt" type="button">Copy Prompt</button>
                </div>
              </div>

              <div class="spec-pane">
                <div class="spec-pane-hdr">
                  <span class="spec-pane-lbl">
                    <span class="spec-lbl-dot"></span>
                    <span id="recipe-lbl">Core Recipe & Motion Curve</span>
                  </span>
                  <button class="oai-btn" id="spec-copy-code" type="button" style="height:28px;padding:0 11px;font-size:11.5px">Copy Code</button>
                </div>

                <!-- Real-Time Physics Curve Oscilloscope -->
                <div class="oscilloscope-box" aria-label="Live motion curve telemetry">
                  <div class="osc-top">
                    <span class="osc-legend">
                      <span><i style="display:inline-block;width:8px;height:2px;background:var(--active-accent-hi);border-radius:2px"></i>Continuity\u25CF</span>
                      <span><i style="display:inline-block;width:8px;height:1.5px;border-top:1.5px dashed rgba(255,255,255,0.34)"></i>Default AI</span>
                    </span>
                    <span id="osc-readout">t=0.00s \xB7 y=0.00</span>
                  </div>
                  <svg class="osc-svg" viewBox="0 0 320 48" preserveAspectRatio="none">
                    <line x1="0" y1="24" x2="320" y2="24" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
                    <line id="osc-playhead" x1="0" y1="2" x2="0" y2="46" stroke="rgba(255,255,255,0.18)" stroke-width="1" stroke-dasharray="2 2"/>
                    <path id="osc-def-path" d="" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="1.35" stroke-dasharray="3 3"/>
                    <path id="osc-cont-path" d="" fill="none" stroke="var(--active-accent-hi)" stroke-width="2" stroke-linecap="round"/>
                    <circle id="osc-bead-halo" cx="0" cy="24" r="6" fill="var(--active-glow)"/>
                    <circle id="osc-bead" cx="0" cy="24" r="3" fill="#FFFFFF" stroke="var(--active-accent)" stroke-width="1.5"/>
                  </svg>
                </div>

                <pre class="spec-code-pre" id="spec-code"></pre>
                <div class="spec-pane-foot">
                  <span style="font-size:12px;color:var(--ink-muted)">GPU-composited \xB7 Interruptible \xB7 Reduced-motion safe</span>
                </div>
              </div>
            </div>
          </section>

          <!-- Swiss Architectural 3-Column Specification Strip -->
          <section class="oai-pillars" aria-label="Studio architecture">
            <div class="pillar-item">
              <div class="pillar-num">01 / NATIVE</div>
              <div class="pillar-title">56 Live Native Engines</div>
              <p class="pillar-desc">Real-time WebGL2 shaders, Canvas 2D physics, SVG curves, and FLIP transforms running at 60fps\u2014zero prerecorded videos.</p>
              <p class="pillar-desc-zh">\u5168\u90E8\u7531\u539F\u751F WebGL2\u3001Canvas\u3001SVG \u4E0E CSS \u5B9E\u65F6\u6F14\u7B97\uFF0C60fps \u771F\u4EA4\u4E92\uFF0C\u62D2\u7EDD\u4EFB\u4F55\u5F55\u5C4F\u89C6\u9891\u3002</p>
            </div>

            <div class="pillar-item">
              <div class="pillar-num">02 / TELEMETRY</div>
              <div class="pillar-title">Synced Compare & Scrubber</div>
              <p class="pillar-desc">Scrub Default AI's stepped teleports next to Continuity\u25CF springs frame-by-frame on one locked clock with live curves.</p>
              <p class="pillar-desc-zh">\u540C\u4E00\u5168\u5C40\u65F6\u949F\u53CC\u5C4F\u5BF9\u7167\u5E76\u652F\u6301\u9010\u5E27\u65F6\u95F4\u8F74\u6413\u6761\uFF0C\u914D\u5408\u5B9E\u65F6\u7269\u7406\u793A\u6CE2\u5668\uFF0C\u5B8C\u6574\u6784\u56FE\u96F6\u5272\u88C2\u3002</p>
            </div>

            <div class="pillar-item">
              <div class="pillar-num">03 / SKILL</div>
              <div class="pillar-title">Scenario Packs & SKILL.md</div>
              <p class="pillar-desc">Copy single EN/\u4E2D\u6587 prompts, grab curated product bundles for AI Chat or SaaS, or install SKILL.md in one click.</p>
              <p class="pillar-desc-zh">\u652F\u6301\u5355\u9879 Prompt \u590D\u5236\u3001\u6309\u4EA7\u54C1\u573A\u666F\u4E00\u952E\u6253\u5305\u590D\u5236\u7EC4\u5408\u89C4\u8303\uFF0C\u6216\u76F4\u63A5\u5B89\u88C5\u5B8C\u6574 SKILL.md\u3002</p>
            </div>
          </section>

          <!-- Stage 3: Full-App Interactive Micro-Product Playground + Dieter Rams Master Switch -->
          <section class="pg-section" id="playground"></section>

          <!-- Curated Scenario Filter & Prompt Bundle Bar -->
          <div class="filter-bar" id="filter-bar" role="region" aria-label="Curated scenario filters">
            <div class="filter-pills" id="filter-pills">
              ${SCENARIO_FILTERS.map((f) => {
      const count = f.ids ? f.ids.length : PATTERNS.length;
      return `
                  <button class="filter-pill${f.key === state.filterKey ? " active" : ""}" data-filter-key="${f.key}" type="button">
                    <span data-filter-lbl="${f.key}">${f.label}</span>
                    <span class="filter-pill-count">${count}</span>
                  </button>
                `;
    }).join("")}
            </div>
            <button class="bundle-copy-btn" id="copy-bundle-btn" type="button"></button>
          </div>

          <!-- All 8 Chromatic Editorial Chapters -->
          <section class="chapters-flow" id="chapters"></section>

          <!-- Signature Pitch-Black Monograph Closing Plate -->
          <footer class="sig-footer">
            <div class="sig-footer-top">
              <div class="sig-footer-col">
                <div class="sig-footer-kicker">ARCHIVE \xB7 EDITIONS 01\u201309</div>
                <p class="sig-footer-copy" id="sig-footer-copy">
                  Fifty-six live studies in interface continuity\u2014native WebGL2, Canvas 2D, SVG, and FLIP physics. Zero prerecorded video.
                </p>
              </div>
              <div class="sig-footer-actions">
                <button class="sig-btn" id="footer-matrix-btn" type="button">\u2190 6\xD76 Matrix</button>
                <button class="sig-btn primary" id="footer-skill-btn" type="button">Install SKILL.md</button>
                <a class="sig-btn" href="#top" id="footer-top-btn">Top \u2191</a>
              </div>
            </div>
            <div class="sig-footer-wordmark" aria-hidden="true">
              <span>Continuity</span><em class="sig-dot">\u25CF</em>
            </div>
            <div class="sig-footer-bar">
              <span>CONTINUITY CRAFT ARCHIVE \xB7 60FPS NATIVE</span>
              <span>\u2318K SEARCH \xB7 SPACE PAUSE \xB7 C COMPARE</span>
            </div>
          </footer>
        </div>
      </main>
    </div>

    <!-- Install Skill Modal -->
    <div class="modal-backdrop" id="skill-backdrop" aria-hidden="true" role="dialog" aria-modal="true">
      <div class="skill-shell">
        <div class="modal-hdr">
          <div>
            <div style="font-size:12px;color:var(--ink-muted);margin-bottom:2px">Agent Skill \xB7 Editions 1.0\u20139.0 (56 Patterns)</div>
            <h2 style="font-size:20px;font-weight:600;letter-spacing:-0.02em">Install Continuity Skill</h2>
          </div>
          <button class="modal-close" id="skill-close" type="button" aria-label="Close">\u2715</button>
        </div>
        <div class="modal-tabs">
          <div class="tab-pill-group" id="skill-tab-group">
            <button class="tab-btn skill-tab active" data-skill-tab="download" type="button">SKILL.md</button>
            <button class="tab-btn skill-tab" data-skill-tab="cli" type="button">CLI Setup</button>
            <button class="tab-btn skill-tab" data-skill-tab="raw" type="button">Raw Prompt</button>
          </div>
          <div class="tab-pill-group" id="skill-lang-group">
            <button class="tab-btn lang-tab active" data-lang="en" type="button">EN</button>
            <button class="tab-btn lang-tab" data-lang="zh" type="button">\u4E2D\u6587</button>
          </div>
        </div>
        <div class="modal-body" id="skill-body"></div>
        <div class="modal-foot">
          <span style="font-size:12px;color:var(--ink-muted)">Antigravity \xB7 Claude Code \xB7 Cursor \xB7 Codex</span>
          <div style="display:flex;gap:8px">
            <button class="oai-btn" id="skill-copy-all" type="button">Copy All 56</button>
            <button class="oai-btn primary" id="skill-download-btn" type="button">Download SKILL.md</button>
          </div>
        </div>
      </div>
    </div>

    <!-- 6\xD76 Specimen Matrix \u2014 Pure #000000 Void + Luminous Antigravity Particle Field (Landing Opening Screen) -->
    <div class="wall-overlay" id="wall-overlay" aria-hidden="true" role="dialog" aria-modal="true">
      <canvas class="wall-particles" id="wall-particles" aria-hidden="true"></canvas>
      <div class="wall-bar">
        <div class="wall-bar-l">
          <span class="rail-orb"></span>
          <span class="wall-title" id="wall-title-txt">Continuity\u25CF \xB7 6\xD76 Specimen Matrix</span>
          <span class="wall-sub" id="wall-sub-txt">36 / 56 live 60fps \xB7 Click any tile to inspect</span>
        </div>
        <div class="wall-bar-r">
          <button class="wall-ghost-btn" id="wall-lang-btn" type="button">EN / \u4E2D\u6587</button>
          <button class="wall-ghost-btn" id="wall-skill-btn" type="button">Install Skill</button>
          <button class="wall-enter-btn" id="wall-close-btn" type="button">Enter Studio \u2193</button>
        </div>
      </div>
      <div class="wall-scroll">
        <div class="wall-grid" id="wall-grid"></div>
      </div>

      <!-- 2.1 Adaptive Dynamic Island Floating Command Dock (Category FLIP Filter + Fluid \u2318K Search) -->
      <div class="wall-island-wrap">
        <div class="wall-island" id="wall-island" role="region" aria-label="Matrix filter and search">
          <div class="wall-island-tabs" id="wall-island-tabs" role="tablist">
            ${WALL_ISLAND_FILTERS.map((f) => `
              <button class="wall-island-tab${f.key === "all" ? " active" : ""}" data-wall-cat="${f.key}" type="button">
                <span data-wall-cat-lbl="${f.key}">${f.label}</span>
              </button>
            `).join("")}
          </div>

          <div class="wall-island-search-bar" id="wall-island-search-bar">
            <span class="wall-search-icon" aria-hidden="true">\u2315</span>
            <input
              class="wall-search-input"
              id="wall-search-input"
              type="text"
              autocomplete="off"
              placeholder="Search 36 specimens (e.g. liquid glass, Diff, Nothing, orb)..."
            />
            <span class="wall-search-count" id="wall-search-count">36 / 36</span>
            <button class="wall-search-close" id="wall-search-close" type="button" aria-label="Close search">\u2715</button>
          </div>

          <button class="wall-island-search-trigger" id="wall-search-trigger" type="button" title="Search Matrix (\u2318K)">
            <span>\u2315</span>
            <kbd>\u2318K</kbd>
          </button>
        </div>
      </div>
    </div>

    <div class="site-toast" id="site-toast" role="status" aria-live="polite"></div>
  `;
  }
  function initEmotiveOrb() {
    const orb = document.getElementById("emotive-orb");
    if (!orb) return;
    window.addEventListener("pointermove", (e) => {
      const r = orb.getBoundingClientRect();
      const cx = r.left + r.width * 0.5;
      const cy = r.top + r.height * 0.5;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist < 280) {
        const pull = (1 - dist / 280) * 6;
        orb.style.transform = `translate(${(dx / Math.max(1, dist) * pull).toFixed(1)}px, ${(dy / Math.max(1, dist) * pull).toFixed(1)}px) scale(1.08)`;
      } else {
        orb.style.transform = "";
      }
    }, { passive: true });
    orb.addEventListener("click", () => {
      foley.playChime();
      const pool = PATTERNS.filter((p) => p.id !== state.activeId);
      const pick = pool[Math.floor(Math.random() * pool.length)];
      selectStudioStudy(pick.id);
      showToast(state.lang === "zh" ? `\u968F\u673A\u8F7D\u5165 ${pick.id} ${pick.titleZh || pick.title}` : `Loaded ${pick.id} ${pick.title}`);
    });
  }
  function initSearch() {
    const input = document.getElementById("study-search");
    const pop = document.getElementById("search-results");
    const updateHighlight = () => {
      const items = pop.querySelectorAll(".sr-item");
      items.forEach((el, idx) => el.classList.toggle("kbd-active", idx === searchHighlightIdx));
    };
    const renderMatches = (q) => {
      const clean = q.trim().toLowerCase();
      searchHighlightIdx = -1;
      if (!clean) {
        pop.classList.remove("open");
        pop.innerHTML = "";
        return;
      }
      const hits = PATTERNS.filter(
        (p) => p.id.includes(clean) || p.title.toLowerCase().includes(clean) || p.titleZh.toLowerCase().includes(clean) || p.promptEn.toLowerCase().includes(clean) || p.promptZh.toLowerCase().includes(clean)
      ).slice(0, 8);
      if (!hits.length) {
        pop.innerHTML = `<div style="padding:12px;font-size:13px;color:var(--ink-muted)">${state.lang === "zh" ? "\u672A\u627E\u5230\u5339\u914D\u6807\u672C" : "No matching studies"}</div>`;
      } else {
        pop.innerHTML = hits.map((p) => {
          const m = editionMeta(p.edition);
          return `
          <button class="sr-item" data-sr-id="${p.id}" type="button">
            <span style="display:inline-flex;align-items:center;gap:8px">
              <span style="width:7px;height:7px;border-radius:999px;background:${m.color};flex-shrink:0"></span>
              <span><strong>${p.id}</strong> ${p.title} ${p.titleZh ? `<span style="color:var(--ink-muted);margin-left:6px">${p.titleZh}</span>` : ""}</span>
            </span>
            <span class="sr-meta">Edition ${p.edition}</span>
          </button>
        `;
        }).join("");
        searchHighlightIdx = 0;
        updateHighlight();
        pop.querySelectorAll(".sr-item").forEach((btn) => {
          btn.addEventListener("click", () => {
            foley.playTick(1420);
            selectStudioStudy(btn.dataset.srId, { scrollToStudio: true });
            input.value = "";
            pop.classList.remove("open");
          });
        });
      }
      pop.classList.add("open");
    };
    input.addEventListener("input", () => renderMatches(input.value));
    input.addEventListener("keydown", (e) => {
      const items = pop.querySelectorAll(".sr-item");
      if (!items.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        searchHighlightIdx = (searchHighlightIdx + 1) % items.length;
        updateHighlight();
        foley.playTick(1100);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        searchHighlightIdx = (searchHighlightIdx - 1 + items.length) % items.length;
        updateHighlight();
        foley.playTick(1220);
      } else if (e.key === "Enter" && searchHighlightIdx >= 0) {
        e.preventDefault();
        items[searchHighlightIdx].click();
        input.blur();
      } else if (e.key === "Escape") {
        pop.classList.remove("open");
        input.blur();
      }
    });
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-bar-row")) pop.classList.remove("open");
    });
  }
  function initScrubber() {
    const track = document.getElementById("studio-scrubber");
    const playBtn = document.getElementById("studio-play-btn");
    const syncPlayBtn = () => {
      playBtn.textContent = state.paused ? "\u25B6" : "\u275A\u275A";
    };
    const togglePause = () => {
      state.paused = !state.paused;
      scheduler.setPaused(state.paused);
      syncPlayBtn();
      foley.playTick(state.paused ? 920 : 1380);
    };
    playBtn.addEventListener("click", togglePause);
    let dragging = false;
    let wasPaused = false;
    const scrubTo = (clientX) => {
      const r = track.getBoundingClientRect();
      if (r.width <= 0) return;
      const u = Math.max(0, Math.min(0.999, (clientX - r.left) / r.width));
      scheduler.setLoopTime(u * LOOP_DURATION);
      foley.playScrub();
    };
    track.addEventListener("pointerdown", (e) => {
      dragging = true;
      wasPaused = state.paused;
      state.paused = true;
      scheduler.setPaused(true);
      syncPlayBtn();
      track.setPointerCapture(e.pointerId);
      scrubTo(e.clientX);
    });
    track.addEventListener("pointermove", (e) => {
      if (dragging) scrubTo(e.clientX);
    });
    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      state.paused = wasPaused;
      scheduler.setPaused(wasPaused);
      syncPlayBtn();
    };
    track.addEventListener("pointerup", endDrag);
    track.addEventListener("pointercancel", endDrag);
    scheduler.onFrame((loopT) => updateLiveTelemetry(loopT));
    return { togglePause };
  }
  function mountStudioStage(pattern, { animateSettle = false } = {}) {
    studioCleanups.forEach((fn) => fn());
    studioCleanups = [];
    const card = document.getElementById("studio-card");
    const area = document.getElementById("studio-live-area");
    const isDark = pattern.theme === "dark";
    card.classList.toggle("theme-dark", isDark);
    area.classList.toggle("is-compare", state.studioMode === "compare");
    if (animateSettle) {
      area.classList.add("settling");
      requestAnimationFrame(() => requestAnimationFrame(() => area.classList.remove("settling")));
    }
    area.innerHTML = "";
    document.querySelectorAll("[data-studio-mode]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.studioMode === state.studioMode);
    });
    if (state.studioMode === "compare") {
      const themeCls = isDark ? "theme-dark" : "theme-white";
      const deck = document.createElement("div");
      deck.className = "compare-deck";
      deck.innerHTML = `
      <div class="compare-pane before">
        <div class="compare-pane-hdr">
          <span class="compare-pane-lbl"><span class="compare-dot"></span>BEFORE \xB7 Default AI</span>
          <span class="compare-tag">${state.lang === "zh" ? "\u786C\u5207 / \u65E0\u6298\u5C04" : "Stepped / Flat"}</span>
        </div>
        <div class="compare-stage ${themeCls}" data-compare-slot="before"></div>
      </div>

      <div class="compare-vs-pill" aria-hidden="true">VS</div>

      <div class="compare-pane after">
        <div class="compare-pane-hdr">
          <span class="compare-pane-lbl"><span class="compare-dot"></span>AFTER \xB7 Continuity\u25CF</span>
          <span class="compare-tag">${state.lang === "zh" ? "60fps \u540C\u9891" : "Synced 60fps"}</span>
        </div>
        <div class="compare-stage ${themeCls}" data-compare-slot="after"></div>
      </div>
    `;
      area.appendChild(deck);
      studioCleanups.push(scheduler.mount(pattern.id, deck.querySelector('[data-compare-slot="before"]'), { alwaysActive: true, mode: "before", lockedMode: true }));
      studioCleanups.push(scheduler.mount(pattern.id, deck.querySelector('[data-compare-slot="after"]'), { alwaysActive: true, mode: "after", lockedMode: true }));
    } else {
      studioCleanups.push(scheduler.mount(pattern.id, area, { alwaysActive: true, mode: state.studioMode, lockedMode: true }));
    }
    const onStageInteract = () => {
      if (pattern.id === "8.1") foley.playToggle(true);
      else if (pattern.id === "8.3") foley.playKeycap();
      else if (pattern.id === "8.4") foley.playTick(1600);
    };
    area.addEventListener("pointerdown", onStageInteract);
    studioCleanups.push(() => area.removeEventListener("pointerdown", onStageInteract));
  }
  function selectStudioStudy(id, { scrollToStudio = false, animateSettle = true, updateURL = true } = {}) {
    const pattern = PATTERNS.find((p) => p.id === id);
    if (!pattern) return;
    state.activeId = id;
    applyActiveEditionTheme(pattern.edition);
    if (updateURL) syncURL();
    const ch = CHAPTERS.find((c) => c.id === pattern.edition);
    document.getElementById("studio-badge-txt").textContent = `${pattern.id} \xB7 ${ch ? state.lang === "zh" ? ch.titleZh : ch.title : pattern.edition}`;
    document.getElementById("studio-bottom-title").textContent = `${pattern.id} ${pattern.title}${state.lang === "zh" && pattern.titleZh ? ` \xB7 ${pattern.titleZh}` : ""}`;
    document.getElementById("spec-title-lbl").textContent = `${state.lang === "zh" ? "AI \u63D0\u793A\u8BCD" : "AI Prompt"} \xB7 ${pattern.id} ${pattern.title}`;
    document.getElementById("spec-prompt").textContent = state.lang === "zh" ? pattern.promptZh : pattern.promptEn;
    document.getElementById("spec-code").textContent = pattern.code;
    document.getElementById("spec-copy-prompt").textContent = state.lang === "zh" ? "\u590D\u5236\u63D0\u793A\u8BCD (\u4E2D\u6587)" : "Copy Prompt (EN)";
    document.getElementById("spec-meta").innerHTML = `
    <span>${pattern.curve}</span>
    <span>${pattern.duration}</span>
    ${INTERACTIVE_HINTS[pattern.id] ? `<span style="color:var(--active-accent);font-weight:500">\u25CF ${INTERACTIVE_HINTS[pattern.id]}</span>` : ""}
  `;
    renderOscilloscopePaths(pattern);
    updateLiveTelemetry(scheduler.getLoopTime());
    document.querySelectorAll(".oai-card").forEach((card) => {
      card.classList.toggle("active", card.dataset.studyId === id);
    });
    document.querySelectorAll(".anchor-chip[data-pick-id]").forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.pickId === id);
    });
    mountStudioStage(pattern, { animateSettle });
    if (scrollToStudio) {
      document.getElementById("studio").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
  function updateBundleButton() {
    const f = SCENARIO_FILTERS.find((x) => x.key === state.filterKey);
    const btn = document.getElementById("copy-bundle-btn");
    if (!btn) return;
    document.querySelectorAll(".filter-pill[data-filter-key]").forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.filterKey === state.filterKey);
    });
    if (!f || !f.ids) {
      btn.classList.remove("visible");
    } else {
      const lbl = state.lang === "zh" ? `\u4E00\u952E\u6253\u5305\u590D\u5236 (${f.ids.length} \u6761 Prompt)` : `Copy Bundle (${f.ids.length} Patterns)`;
      btn.textContent = `\u2726 ${lbl}`;
      btn.classList.add("visible");
    }
  }
  function buildScenarioBundlePrompt(filterObj) {
    const items = filterObj.ids.map((id) => PATTERNS.find((p) => p.id === id)).filter(Boolean);
    const header = state.lang === "zh" ? `# Continuity\u25CF \u573A\u666F\u52A8\u6548\u7EC4\u5408\u89C4\u8303\uFF1A${filterObj.labelZh}\uFF08\u5171 ${items.length} \u6761\uFF09
\u8BF7\u5C06\u4EE5\u4E0B UI \u8FDE\u7EED\u6027\u52A8\u6548\u89C4\u8303\u7EDF\u4E00\u5E94\u7528\u5230\u5F53\u524D\u754C\u9762\uFF0C\u5168\u90E8\u57FA\u4E8E GPU transform/opacity\uFF0C\u652F\u6301\u4E2D\u65AD\u4E0E reduced-motion\uFF1A
` : `# Continuity\u25CF Curated Motion Pack: ${filterObj.label} (${items.length} Patterns)
Apply these GPU-composited, interruptible UI continuity specs consistently across the interface:
`;
    return header + "\n" + items.map((p) => state.lang === "zh" ? `## ${p.id} ${p.title}\uFF08${p.titleZh}\uFF09
- \u66F2\u7EBF\uFF1A${p.curve} \xB7 \u65F6\u957F\uFF1A${p.duration}
- \u63D0\u793A\u8BCD\uFF1A${p.promptZh}
` : `## ${p.id} ${p.title}
- Curve: ${p.curve} \xB7 Duration: ${p.duration}
- Prompt: ${p.promptEn}
`).join("\n");
  }
  function renderChapters() {
    galleryCleanups.forEach((fn) => fn());
    galleryCleanups = [];
    const filterObj = SCENARIO_FILTERS.find((x) => x.key === state.filterKey) || SCENARIO_FILTERS[0];
    const allowSet = filterObj.ids ? new Set(filterObj.ids) : null;
    const host = document.getElementById("chapters");
    host.innerHTML = "";
    const frag = document.createDocumentFragment();
    CHAPTERS.forEach((ch) => {
      const items = PATTERNS.filter((p) => p.edition === ch.id && (!allowSet || allowSet.has(p.id)));
      if (!items.length) return;
      const m = editionMeta(ch.id);
      const sec = document.createElement("section");
      sec.className = "oai-chapter";
      sec.id = `chapter-${ch.id}`;
      sec.style.setProperty("--ch-accent", m.color);
      sec.style.setProperty("--ch-wash", m.wash);
      sec.style.setProperty("--ch-glow", m.glow);
      sec.innerHTML = `
      <div class="oai-chapter-hdr">
        <div class="oai-chapter-left">
          <div class="oai-chapter-kicker">
            <span class="oai-chapter-fig">FIG. ${ch.id}</span>
            <span class="oai-chapter-law-txt">${m.law}</span>
          </div>
          <div class="oai-chapter-title-row">
            <h2 class="oai-chapter-title">${ch.title}</h2>
            <span class="oai-chapter-zh">${ch.titleZh}</span>
          </div>
          <p class="oai-chapter-thesis" data-chapter="${ch.id}">${state.lang === "zh" ? ch.thesisZh : ch.thesis}</p>
        </div>
        <div class="oai-chapter-big-num" aria-hidden="true">${ch.num}</div>
      </div>
    `;
      const grid = document.createElement("div");
      grid.className = "oai-grid";
      items.forEach((p, idx) => {
        const card = document.createElement("article");
        const isFeatured = items.length >= 3 && idx === 0;
        card.className = `oai-card${isFeatured ? " is-featured" : ""}${p.id === state.activeId ? " active" : ""}`;
        card.dataset.studyId = p.id;
        card.tabIndex = 0;
        const mat = document.createElement("div");
        mat.className = "oai-card-mat";
        const stage = document.createElement("div");
        stage.className = `oai-card-stage ${p.theme === "dark" ? "theme-dark" : "theme-white"}`;
        mat.appendChild(stage);
        const meta = document.createElement("div");
        meta.className = "oai-card-meta";
        const promptExcerpt = state.lang === "zh" ? p.promptZh : p.promptEn;
        meta.innerHTML = isFeatured ? `
        <div class="oai-card-left">
          <div class="oai-featured-kicker">LEAD SPECIMEN \xB7 FIG. ${p.id}</div>
          <div class="oai-card-title-row">
            <h3 class="oai-card-title">${p.title}</h3>
            <span class="oai-card-zh">${p.titleZh}</span>
          </div>
          <p class="oai-featured-desc" data-feat-id="${p.id}">${promptExcerpt}</p>
          <div class="oai-card-whisper">${p.curve} \xB7 ${p.duration}</div>
        </div>
        <span class="oai-card-cue">${state.lang === "zh" ? "\u5728\u5DE5\u574A\u4E2D\u68C0\u89C6 \u2192" : "Inspect in Studio \u2192"}</span>
      ` : `
        <div class="oai-card-left">
          <div class="oai-card-title-row">
            <span class="oai-card-id">${p.id}</span>
            <h3 class="oai-card-title">${p.title}</h3>
            <span class="oai-card-zh">${p.titleZh}</span>
          </div>
          <div class="oai-card-whisper">${p.curve} \xB7 ${p.duration}</div>
        </div>
        <span class="oai-card-cue">${state.lang === "zh" ? "\u68C0\u89C6 \u2191" : "Inspect \u2191"}</span>
      `;
        card.appendChild(mat);
        card.appendChild(meta);
        card.addEventListener("click", (e) => {
          if (e.target.closest('[data-interactive="true"]')) {
            if (p.id === "8.1") foley.playToggle(true);
            else if (p.id === "8.3") foley.playKeycap();
            else if (p.id === "8.4") foley.playTick(1600);
            return;
          }
          foley.playTick(1340);
          selectStudioStudy(p.id, { scrollToStudio: true });
        });
        grid.appendChild(card);
        galleryCleanups.push(scheduler.mount(p.id, stage, { alwaysActive: false, mode: "after", lockedMode: false }));
        const hint = INTERACTIVE_HINTS[p.id];
        if (hint) {
          const badge = document.createElement("div");
          badge.className = "oai-play-badge";
          badge.innerHTML = `<span class="blue-dot"></span><span>${hint}</span>`;
          stage.appendChild(badge);
        }
      });
      sec.appendChild(grid);
      frag.appendChild(sec);
    });
    host.appendChild(frag);
    updateBundleButton();
  }
  function syncLangUI() {
    const isZh = state.lang === "zh";
    document.body.classList.toggle("lang-zh", isZh);
    syncURL();
    document.getElementById("rail-lang").textContent = isZh ? "\u4E2D\u6587 / EN" : "EN / \u4E2D\u6587";
    document.getElementById("mob-lang").textContent = isZh ? "\u4E2D\u6587" : "EN / \u4E2D\u6587";
    document.getElementById("spec-lang-btn").textContent = isZh ? "\u4E2D\u6587" : "EN / \u4E2D\u6587";
    document.getElementById("rail-skill").textContent = isZh ? "\u5B89\u88C5 Skill" : "Install Skill";
    document.getElementById("mob-skill").textContent = isZh ? "\u5B89\u88C5 Skill" : "Install Skill";
    document.getElementById("nav-studio-txt").textContent = isZh ? "\u5B9E\u65F6\u5DE5\u574A" : "Live Studio";
    document.getElementById("nav-pg-txt").textContent = isZh ? "\u6574\u673A\u8BD5\u73A9\u53F0" : "Playground";
    document.getElementById("nav-wall-txt").textContent = isZh ? "6\xD76 \u6807\u672C\u77E9\u9635" : "6\xD76 Matrix";
    document.getElementById("nav-all-txt").textContent = isZh ? "\u5168\u90E8\u6807\u672C" : "All Specimens";
    document.getElementById("wall-title-txt").textContent = isZh ? "Continuity\u25CF \xB7 6\xD76 \u6807\u672C\u77E9\u9635" : "Continuity\u25CF \xB7 6\xD76 Specimen Matrix";
    document.getElementById("wall-sub-txt").textContent = isZh ? "36 / 56 \u5B9E\u65F6 60fps \xB7 \u9ED1\u4E1D\u7ED2\u6697\u623F\u666F\u6DF1 \xB7 \u70B9\u51FB\u4EFB\u610F\u683C\u5B50 FLIP \u98DE\u5165\u5DE5\u574A" : "36 / 56 live 60fps \xB7 Black velvet darkroom \xB7 Click any tile to FLIP into Studio";
    document.getElementById("wall-skill-btn").textContent = isZh ? "\u5B89\u88C5 Skill" : "Install Skill";
    document.getElementById("wall-close-btn").textContent = isZh ? "\u8FDB\u5165\u5B9E\u9A8C\u5BA4 \u2193" : "Enter Studio \u2193";
    const backBtnTxt = document.getElementById("studio-back-matrix-txt");
    if (backBtnTxt) backBtnTxt.textContent = isZh ? "6\xD76 \u77E9\u9635" : "6\xD76 Matrix";
    const wallInp = document.getElementById("wall-search-input");
    if (wallInp) {
      wallInp.placeholder = isZh ? "\u641C\u7D22 36 \u7EC4\u6807\u672C\uFF08\u5982 \u6DB2\u6001\u73BB\u7483 / Diff / \u601D\u7EF4\u94FE / Nothing / \u5F39\u7C27\uFF09\u2026" : "Search 36 specimens (e.g. liquid glass, Diff, Nothing, orb)...";
    }
    WALL_ISLAND_FILTERS.forEach((f) => {
      const el = document.querySelector(`[data-wall-cat-lbl="${f.key}"]`);
      if (el) el.textContent = isZh ? f.labelZh : f.label;
    });
    document.querySelectorAll(".wall-tile[data-wall-id]").forEach((tile) => {
      const p2 = PATTERNS.find((x) => x.id === tile.dataset.wallId);
      const nameEl = tile.querySelector(".wall-tile-name");
      if (p2 && nameEl) nameEl.textContent = isZh && p2.titleZh ? p2.titleZh : p2.title;
    });
    document.getElementById("lbl-explore").textContent = isZh ? "\u63A2\u7D22" : "Explore";
    document.getElementById("lbl-editions").textContent = isZh ? "\u4E5D\u5927\u7AE0\u8282" : "Editions";
    document.getElementById("sound-lbl").textContent = isZh ? state.soundOn ? "\u62DF\u97F3\u5F00" : "\u62DF\u97F3\u5173" : state.soundOn ? "Sound On" : "Sound";
    document.getElementById("share-btn-txt").textContent = isZh ? "\u5206\u4EAB\u94FE\u63A5" : "Share";
    document.getElementById("recipe-lbl").textContent = isZh ? "\u6838\u5FC3\u4EE3\u7801\u4E0E\u5B9E\u65F6\u66F2\u7EBF" : "Core Recipe & Motion Curve";
    document.getElementById("spec-copy-code").textContent = isZh ? "\u590D\u5236\u4EE3\u7801" : "Copy Code";
    document.getElementById("eyebrow-txt").textContent = isZh ? "\u4EA4\u4E92\u8FDE\u7EED\u6027\u7814\u7A76\u5E74\u9274 \xB7 EDITIONS 01\u201309 \xB7 56 \u9879\u539F\u751F 60FPS \u6807\u672C" : "MONOGRAPH NO. 01\u201309 \xB7 56 LIVE SPECIMENS \xB7 60FPS NATIVE";
    const fCopy = document.getElementById("sig-footer-copy");
    if (fCopy) {
      fCopy.textContent = isZh ? "56 \u9879\u539F\u751F\u7EAF\u4EE3\u7801 60fps \u754C\u9762\u8FDE\u7EED\u6027\u7814\u7A76\u6807\u672C\u2014\u2014\u6DB5\u76D6 WebGL2 \u5149\u5B66\u3001\u5F39\u7C27\u7269\u7406\u4E0E AI \u667A\u80FD\u4F53\u4EA4\u4E92\uFF0C\u96F6\u5F55\u5C4F\u3002" : "Fifty-six live studies in interface continuity\u2014native WebGL2, Canvas 2D, SVG, and FLIP physics. Zero prerecorded video.";
    }
    const fMat = document.getElementById("footer-matrix-btn");
    if (fMat) fMat.textContent = isZh ? "\u2190 \u8FD4\u56DE 6\xD76 \u6807\u672C\u77E9\u9635" : "\u2190 6\xD76 Matrix";
    const fSk = document.getElementById("footer-skill-btn");
    if (fSk) fSk.textContent = isZh ? "\u5B89\u88C5 SKILL.md" : "Install SKILL.md";
    const fTop = document.getElementById("footer-top-btn");
    if (fTop) fTop.textContent = isZh ? "\u56DE\u5230\u9876\u90E8 \u2191" : "Top \u2191";
    const modeLabels = {
      after: isZh ? "Continuity" : "Continuity",
      before: isZh ? "\u666E\u901A AI" : "Default AI",
      compare: isZh ? "\u53CC\u5C4F\u5BF9\u7167" : "Compare"
    };
    document.querySelectorAll("[data-studio-mode]").forEach((btn) => {
      btn.textContent = modeLabels[btn.dataset.studioMode] || btn.textContent;
    });
    document.querySelectorAll("[data-ed-short]").forEach((el) => {
      const m = editionMeta(el.dataset.edShort);
      el.textContent = isZh ? m.shortZh : m.short;
    });
    ANCHOR_PICKS.forEach((pick) => {
      const el = document.querySelector(`[data-pick-lbl="${pick.id}"]`);
      if (el) el.textContent = isZh ? pick.labelZh : pick.label;
    });
    SCENARIO_FILTERS.forEach((f) => {
      const el = document.querySelector(`[data-filter-lbl="${f.key}"]`);
      if (el) el.textContent = isZh ? f.labelZh : f.label;
    });
    updateBundleButton();
    document.querySelectorAll(".lang-tab[data-lang]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });
    document.querySelectorAll(".oai-chapter-thesis[data-chapter]").forEach((el) => {
      const ch = CHAPTERS.find((c) => c.id === el.dataset.chapter);
      if (ch) el.textContent = isZh ? ch.thesisZh : ch.thesis;
    });
    document.querySelectorAll(".oai-card-cue").forEach((el) => {
      const isFeat = el.closest(".oai-card")?.classList.contains("is-featured");
      el.textContent = isFeat ? isZh ? "\u5728\u5DE5\u574A\u4E2D\u68C0\u89C6 \u2192" : "Inspect in Studio \u2192" : isZh ? "\u68C0\u89C6 \u2191" : "Inspect \u2191";
    });
    document.querySelectorAll(".oai-featured-desc[data-feat-id]").forEach((el) => {
      const p2 = PATTERNS.find((x) => x.id === el.dataset.featId);
      if (p2) el.textContent = isZh ? p2.promptZh : p2.promptEn;
    });
    const p = PATTERNS.find((x) => x.id === state.activeId);
    if (p) {
      const ch = CHAPTERS.find((c) => c.id === p.edition);
      document.getElementById("studio-badge-txt").textContent = `${p.id} \xB7 ${ch ? isZh ? ch.titleZh : ch.title : p.edition}`;
      document.getElementById("spec-title-lbl").textContent = `${isZh ? "AI \u63D0\u793A\u8BCD" : "AI Prompt"} \xB7 ${p.id} ${p.title}`;
      document.getElementById("spec-prompt").textContent = isZh ? p.promptZh : p.promptEn;
      document.getElementById("spec-copy-prompt").textContent = isZh ? "\u590D\u5236\u63D0\u793A\u8BCD (\u4E2D\u6587)" : "Copy Prompt (EN)";
      document.getElementById("studio-bottom-title").textContent = `${p.id} ${p.title}${isZh && p.titleZh ? ` \xB7 ${p.titleZh}` : ""}`;
      if (state.studioMode === "compare") mountStudioStage(p, { animateSettle: false });
    }
    if (playgroundCtrl) playgroundCtrl.syncLang();
    if (state.skillOpen) renderSkillModalBody();
    requestAnimationFrame(() => refreshAllSharedPills({ immediate: true }));
  }
  function initSharedPills() {
    sharedPills.studioMode = attachSharedPill(document.getElementById("studio-mode-group"), {
      itemSelector: ".mode-pill[data-studio-mode]",
      pillClass: "shared-spring-pill"
    });
    sharedPills.filterPack = attachSharedPill(document.querySelector(".filter-pills"), {
      itemSelector: ".filter-pill[data-filter-key]",
      pillClass: "shared-spring-pill"
    });
    sharedPills.skillTab = attachSharedPill(document.getElementById("skill-tab-group"), {
      itemSelector: ".skill-tab",
      pillClass: "shared-spring-pill"
    });
    sharedPills.skillLang = attachSharedPill(document.getElementById("skill-lang-group"), {
      itemSelector: ".lang-tab",
      pillClass: "shared-spring-pill"
    });
    sharedPills.islandCat = attachSharedPill(document.getElementById("wall-island-tabs"), {
      itemSelector: ".wall-island-tab",
      pillClass: "shared-spring-pill"
    });
    sharedPills.railExplore = attachSharedPill(document.getElementById("rail-group-explore"), {
      itemSelector: ".rail-link",
      axis: "y",
      pillClass: "shared-spring-pill"
    });
    sharedPills.railEditions = attachSharedPill(document.getElementById("rail-group-editions"), {
      itemSelector: ".rail-link",
      axis: "y",
      pillClass: "shared-spring-pill"
    });
  }
  function refreshAllSharedPills(opts = {}) {
    Object.values(sharedPills).forEach((ctrl) => ctrl?.update?.(opts));
  }
  function openSkillModal(triggerEl = null) {
    foley.playTick(1460);
    state.skillOpen = true;
    renderSkillModalBody();
    const bd = document.getElementById("skill-backdrop");
    const shell = bd?.querySelector(".skill-shell");
    setModalAnchorFromEvent(shell, triggerEl);
    bd.classList.add("open");
    bd.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => {
      sharedPills.skillTab?.update({ immediate: true });
      sharedPills.skillLang?.update({ immediate: true });
    });
  }
  function closeSkillModal() {
    if (!state.skillOpen) return;
    state.skillOpen = false;
    const bd = document.getElementById("skill-backdrop");
    bd.classList.remove("open");
    bd.setAttribute("aria-hidden", "true");
    const wallOpen = document.getElementById("wall-overlay")?.classList.contains("open");
    if (!wallOpen) document.body.style.overflow = "";
  }
  var WALL_36_IDS = [
    "9.1",
    "5.1",
    "5.3",
    "2.1",
    "8.1",
    "1.1",
    "9.2",
    "9.3",
    "9.4",
    "9.5",
    "9.6",
    "8.2",
    "1.4",
    "1.7",
    "2.4",
    "3.3",
    "3.4",
    "8.3",
    "1.2",
    "1.3",
    "1.5",
    "1.6",
    "2.2",
    "2.3",
    "2.5",
    "2.6",
    "3.1",
    "3.2",
    "3.5",
    "3.6",
    "4.1",
    "4.2",
    "6.1",
    "6.4",
    "7.1",
    "8.4"
  ];
  function applyWallFilter({ animateFlip = true } = {}) {
    const grid = document.getElementById("wall-grid");
    if (!grid) return;
    const filterDef = WALL_ISLAND_FILTERS.find((f) => f.key === state.wallCategory) || WALL_ISLAND_FILTERS[0];
    const allowedIds = filterDef.ids ? new Set(filterDef.ids) : null;
    const q = state.wallQuery.trim().toLowerCase();
    let matched = 0;
    const mutate = () => {
      grid.querySelectorAll(".wall-tile").forEach((tile) => {
        const id = tile.dataset.wallId;
        const p = PATTERNS.find((x) => x.id === id);
        let ok = !allowedIds || allowedIds.has(id);
        if (ok && q && p) {
          const hay = `${p.id} ${p.title} ${p.titleZh || ""} ${p.edition} ${p.promptEn || ""} ${p.promptZh || ""}`.toLowerCase();
          ok = hay.includes(q);
        }
        tile.classList.toggle("is-filtered-out", !ok);
        if (ok) matched++;
      });
    };
    if (animateFlip) runFlipGridReflow(grid, mutate);
    else mutate();
    const countEl = document.getElementById("wall-search-count");
    if (countEl) countEl.textContent = `${matched} / ${WALL_36_IDS.length}`;
    if (wallParticlesCtrl) {
      wallParticlesCtrl.pulseAt(window.innerWidth * 0.5, window.innerHeight - 64, Math.random());
    }
  }
  function setWallSearchMode(active) {
    const island = document.getElementById("wall-island");
    const inp = document.getElementById("wall-search-input");
    if (!island) return;
    state.wallSearching = Boolean(active);
    island.classList.toggle("is-searching", state.wallSearching);
    if (state.wallSearching) {
      if (inp) setTimeout(() => {
        inp.focus();
        inp.select();
      }, 90);
    } else {
      if (state.wallQuery) {
        state.wallQuery = "";
        if (inp) inp.value = "";
        applyWallFilter({ animateFlip: true });
      }
      requestAnimationFrame(() => sharedPills.islandCat?.update({ immediate: true }));
    }
  }
  function openExhibitionWall({ silent = false, instant = false } = {}) {
    if (!silent) foley.playChime();
    clearTimeout(wallCloseTimer);
    const overlay = document.getElementById("wall-overlay");
    const grid = document.getElementById("wall-grid");
    const canvas = document.getElementById("wall-particles");
    if (!overlay || !grid) return;
    wallCleanups.forEach((fn) => fn());
    wallCleanups = [];
    if (wallParticlesCtrl) {
      wallParticlesCtrl.destroy();
      wallParticlesCtrl = null;
    }
    grid.innerHTML = "";
    const frag = document.createDocumentFragment();
    const tiles = [];
    WALL_36_IDS.forEach((id, idx) => {
      const p = PATTERNS.find((x) => x.id === id);
      if (!p) return;
      const tile = document.createElement("div");
      tile.className = "wall-tile";
      tile.dataset.wallId = p.id;
      const row = Math.floor(idx / 6);
      const col = idx % 6;
      tile.style.setProperty("--tile-delay", `${(row + col) * 24}ms`);
      const stage = document.createElement("div");
      stage.className = `wall-tile-stage ${p.theme === "dark" ? "theme-dark" : "theme-white"}`;
      const foot = document.createElement("div");
      foot.className = "wall-tile-foot";
      foot.innerHTML = `
      <span class="wall-tile-name">${state.lang === "zh" && p.titleZh ? p.titleZh : p.title}</span>
      <span class="wall-tile-id">${p.id}</span>
    `;
      tile.appendChild(stage);
      tile.appendChild(foot);
      tile.addEventListener("click", () => {
        foley.playTick(1460);
        flyTileToStudio({
          tileEl: tile,
          pattern: p,
          isZh: state.lang === "zh",
          onMountTarget: () => selectStudioStudy(p.id, { scrollToStudio: false, animateSettle: false }),
          onDismissOverlay: () => closeExhibitionWall({ depthRecede: true })
        });
      });
      frag.appendChild(tile);
      tiles.push(tile);
      wallCleanups.push(scheduler.mount(p.id, stage, { alwaysActive: true, mode: "after", lockedMode: true }));
    });
    grid.appendChild(frag);
    overlay.classList.remove("depth-receding");
    overlay.classList.toggle("instant-open", instant);
    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    wallParticlesCtrl = mountWallParticles(canvas, overlay);
    applyWallFilter({ animateFlip: false });
    requestAnimationFrame(() => sharedPills.islandCat?.update({ immediate: true }));
    let cursor = 0;
    const sweep = () => {
      const visible = tiles.filter((t) => !t.classList.contains("is-filtered-out"));
      tiles.forEach((t) => t.classList.remove("aurora-lit"));
      if (visible.length) {
        const lead = visible[cursor % visible.length];
        lead.classList.add("aurora-lit");
        if (visible.length > 7) visible[(cursor + 7) % visible.length].classList.add("aurora-lit");
        if (visible.length > 19) visible[(cursor + 19) % visible.length].classList.add("aurora-lit");
        if (wallParticlesCtrl) {
          const r = lead.getBoundingClientRect();
          if (r.width > 0 && r.top >= -40 && r.bottom <= window.innerHeight + 40) {
            wallParticlesCtrl.pulseAt(r.left + r.width * 0.5, r.top + r.height * 0.5, cursor * 0.13 % 1);
          }
        }
        cursor = (cursor + 1) % visible.length;
      }
    };
    sweep();
    clearInterval(wallAuroraTimer);
    wallAuroraTimer = setInterval(sweep, 1600);
  }
  function closeExhibitionWall({ depthRecede = false } = {}) {
    const overlay = document.getElementById("wall-overlay");
    if (!overlay || !overlay.classList.contains("open")) return;
    overlay.classList.remove("instant-open");
    if (depthRecede) overlay.classList.add("depth-receding");
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    clearInterval(wallAuroraTimer);
    setWallSearchMode(false);
    const teardown = () => {
      overlay.classList.remove("depth-receding");
      if (wallParticlesCtrl) {
        wallParticlesCtrl.destroy();
        wallParticlesCtrl = null;
      }
      wallCleanups.forEach((fn) => fn());
      wallCleanups = [];
      const grid = document.getElementById("wall-grid");
      if (grid) grid.innerHTML = "";
      refreshAllSharedPills({ immediate: true });
    };
    clearTimeout(wallCloseTimer);
    if (depthRecede) wallCloseTimer = setTimeout(teardown, 300);
    else teardown();
  }
  function renderSkillModalBody() {
    const body = document.getElementById("skill-body");
    document.querySelectorAll(".skill-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.skillTab === state.skillTab);
    });
    if (state.skillTab === "download") {
      const md = buildSkillMarkdown(state.lang);
      const kb = (new Blob([md]).size / 1024).toFixed(1);
      body.innerHTML = `
      <div style="padding:14px;border-radius:14px;border:1px solid var(--border);background:var(--surface);display:flex;justify-content:space-between;align-items:center;gap:12px">
        <div>
          <div style="font-family:var(--font-mono);font-size:12.5px;font-weight:500">ui-continuity-craft/${state.lang === "zh" ? "SKILL.zh-CN.md" : "SKILL.md"}</div>
          <div style="font-size:12px;color:var(--ink-muted);margin-top:2px">56 production continuity specs \xB7 ${kb} KB</div>
        </div>
        <button class="oai-btn" id="skill-copy-md" type="button">Copy File</button>
      </div>
      <pre class="spec-code-pre" style="max-height:240px;overflow-y:auto"></pre>
    `;
      body.querySelector("pre").textContent = md.slice(0, 1350) + "\n\n... (all 56 patterns included)";
      body.querySelector("#skill-copy-md").addEventListener("click", () => copyText(md, "SKILL.md"));
    } else if (state.skillTab === "cli") {
      const targets = [
        { key: "antigravity", label: "Agent Skills CLI & Google Antigravity" },
        { key: "claude", label: "Claude Code (.claude/skills)" },
        { key: "cursor", label: "Cursor Rules (.cursor/rules)" }
      ];
      body.innerHTML = targets.map((t) => `
      <div class="cli-block">
        <div class="cli-hdr"><span>${t.label}</span><button class="cli-copy" data-cli="${t.key}" type="button">Copy</button></div>
        <pre class="cli-pre">${CLI_SNIPPETS[t.key]}</pre>
      </div>
    `).join("");
      body.querySelectorAll(".cli-copy").forEach((b) => b.addEventListener("click", () => copyText(CLI_SNIPPETS[b.dataset.cli], `${b.dataset.cli} command`)));
    } else {
      body.innerHTML = `<div style="padding:14px;border-radius:14px;border:1px solid var(--border);background:var(--surface);font-size:13px;line-height:1.6;max-height:300px;overflow-y:auto;white-space:pre-wrap"></div>`;
      body.querySelector("div").textContent = buildFullSkillPrompt(state.lang);
    }
  }
  function bindEvents(scrubberCtrl) {
    const toggleLang = () => {
      foley.playTick(1360);
      state.lang = state.lang === "en" ? "zh" : "en";
      syncLangUI();
    };
    document.getElementById("rail-lang").addEventListener("click", toggleLang);
    document.getElementById("mob-lang").addEventListener("click", toggleLang);
    document.getElementById("spec-lang-btn").addEventListener("click", toggleLang);
    const soundBtn = document.getElementById("rail-sound");
    soundBtn.addEventListener("click", () => {
      state.soundOn = !state.soundOn;
      soundBtn.classList.toggle("sound-on", state.soundOn);
      foley.setEnabled(state.soundOn);
      document.getElementById("sound-lbl").textContent = state.lang === "zh" ? state.soundOn ? "\u62DF\u97F3\u5F00" : "\u62DF\u97F3\u5173" : state.soundOn ? "Sound On" : "Sound";
      showToast(state.lang === "zh" ? state.soundOn ? "\u5DF2\u5F00\u542F\u7CBE\u5BC6\u786C\u4EF6\u5FAE\u62DF\u97F3" : "\u5DF2\u9759\u97F3" : state.soundOn ? "Tactile hardware foley enabled" : "Sound muted");
    });
    document.getElementById("studio-share-btn").addEventListener("click", () => {
      syncURL();
      copyText(window.location.href, state.lang === "zh" ? `${state.activeId} \u76F4\u8FBE\u94FE\u63A5` : `link to ${state.activeId}`);
    });
    document.getElementById("open-wall-btn").addEventListener("click", () => openExhibitionWall());
    document.getElementById("studio-back-matrix")?.addEventListener("click", () => openExhibitionWall());
    document.getElementById("footer-matrix-btn")?.addEventListener("click", () => openExhibitionWall());
    document.getElementById("footer-skill-btn")?.addEventListener("click", (e) => openSkillModal(e.currentTarget));
    document.getElementById("wall-close-btn").addEventListener("click", () => {
      foley.playTick(1320);
      closeExhibitionWall();
    });
    document.getElementById("wall-lang-btn").addEventListener("click", toggleLang);
    document.getElementById("wall-skill-btn").addEventListener("click", (e) => {
      openSkillModal(e.currentTarget);
    });
    document.querySelectorAll(".wall-island-tab[data-wall-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        foley.playTick(1380);
        state.wallCategory = btn.dataset.wallCat;
        document.querySelectorAll(".wall-island-tab").forEach((b) => {
          b.classList.toggle("active", b.dataset.wallCat === state.wallCategory);
        });
        sharedPills.islandCat?.update();
        applyWallFilter({ animateFlip: true });
      });
    });
    document.getElementById("wall-search-trigger")?.addEventListener("click", () => {
      foley.playTick(1440);
      setWallSearchMode(true);
    });
    document.getElementById("wall-search-close")?.addEventListener("click", () => {
      foley.playTick(1220);
      setWallSearchMode(false);
    });
    document.getElementById("wall-search-input")?.addEventListener("input", (e) => {
      state.wallQuery = e.target.value || "";
      applyWallFilter({ animateFlip: true });
    });
    document.getElementById("rail-skill").addEventListener("click", (e) => openSkillModal(e.currentTarget));
    document.getElementById("mob-skill").addEventListener("click", (e) => openSkillModal(e.currentTarget));
    document.getElementById("skill-close").addEventListener("click", closeSkillModal);
    document.getElementById("skill-backdrop").addEventListener("click", (e) => {
      if (e.target.id === "skill-backdrop") closeSkillModal();
    });
    document.getElementById("skill-download-btn").addEventListener("click", downloadSkillFile);
    document.getElementById("skill-copy-all").addEventListener("click", () => {
      copyText(buildFullSkillPrompt(state.lang), `all 56 prompts (${state.lang.toUpperCase()})`);
    });
    document.querySelectorAll(".skill-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        foley.playTick(1300);
        state.skillTab = btn.dataset.skillTab;
        renderSkillModalBody();
        sharedPills.skillTab?.update();
      });
    });
    document.querySelectorAll(".lang-tab[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        foley.playTick(1360);
        state.lang = btn.dataset.lang;
        syncLangUI();
        sharedPills.skillLang?.update();
      });
    });
    document.querySelectorAll(".anchor-chip[data-pick-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        foley.playTick(1400);
        selectStudioStudy(btn.dataset.pickId);
      });
    });
    document.querySelectorAll(".filter-pill[data-filter-key]").forEach((btn) => {
      btn.addEventListener("click", () => {
        foley.playTick(1280);
        state.filterKey = btn.dataset.filterKey;
        syncURL();
        renderChapters();
        sharedPills.filterPack?.update();
      });
    });
    document.getElementById("copy-bundle-btn").addEventListener("click", () => {
      const f = SCENARIO_FILTERS.find((x) => x.key === state.filterKey);
      if (!f || !f.ids) return;
      copyText(buildScenarioBundlePrompt(f), state.lang === "zh" ? f.labelZh : f.label);
    });
    document.querySelectorAll("[data-studio-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        foley.playTick(1440);
        state.studioMode = btn.dataset.studioMode;
        syncURL();
        const p = PATTERNS.find((x) => x.id === state.activeId);
        if (p) mountStudioStage(p, { animateSettle: true });
        sharedPills.studioMode?.update();
      });
    });
    document.getElementById("studio-slowmo").addEventListener("click", () => {
      foley.playTick(1120);
      state.slowMo = !state.slowMo;
      document.getElementById("studio-slowmo").classList.toggle("active", state.slowMo);
      scheduler.setSlowMo(state.slowMo);
    });
    const stepStudy = (delta) => {
      foley.playTick(delta > 0 ? 1420 : 1220);
      const idx = PATTERNS.findIndex((p) => p.id === state.activeId);
      const next = PATTERNS[(idx + delta + PATTERNS.length) % PATTERNS.length];
      selectStudioStudy(next.id);
    };
    document.getElementById("studio-prev").addEventListener("click", () => stepStudy(-1));
    document.getElementById("studio-next").addEventListener("click", () => stepStudy(1));
    document.getElementById("spec-copy-prompt").addEventListener("click", () => {
      const p = PATTERNS.find((x) => x.id === state.activeId);
      if (p) copyText(state.lang === "zh" ? p.promptZh : p.promptEn, `${p.id} Prompt`);
    });
    document.getElementById("spec-copy-code").addEventListener("click", () => {
      const p = PATTERNS.find((x) => x.id === state.activeId);
      if (p) copyText(p.code, `${p.id} Core Recipe`);
    });
    window.addEventListener("scroll", () => {
      const chEls = CHAPTERS.map((c) => document.getElementById(`chapter-${c.id}`)).filter(Boolean);
      const pgEl = document.getElementById("playground");
      let activeCh = null;
      for (const el of chEls) {
        if (el.getBoundingClientRect().top <= 170) activeCh = el.id.replace("chapter-", "");
      }
      const pgActive = !activeCh && pgEl && pgEl.getBoundingClientRect().top <= 240;
      document.querySelectorAll("[data-rail-ch]").forEach((a) => {
        a.classList.toggle("active", a.dataset.railCh === activeCh);
      });
      document.querySelector('[data-rail="playground"]')?.classList.toggle("active", Boolean(pgActive));
      document.querySelector('[data-rail="studio"]')?.classList.toggle("active", !activeCh && !pgActive);
      const activePattern = PATTERNS.find((x) => x.id === state.activeId);
      const hueEdition = activeCh || (activePattern ? activePattern.edition : "5.0");
      document.documentElement.style.setProperty("--ambient-hue", editionMeta(hueEdition).ambient);
      sharedPills.railExplore?.update();
      sharedPills.railEditions?.update();
    }, { passive: true });
    window.addEventListener("keydown", (e) => {
      const wallOpen = document.getElementById("wall-overlay")?.classList.contains("open");
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (wallOpen) {
          setWallSearchMode(true);
        } else {
          const inp = document.getElementById("study-search");
          if (inp) {
            inp.focus();
            inp.select();
          }
        }
        return;
      }
      if (e.key === "Escape") {
        if (state.skillOpen) {
          closeSkillModal();
          return;
        }
        if (wallOpen && state.wallSearching) {
          setWallSearchMode(false);
          return;
        }
        closeExhibitionWall();
        return;
      }
      if (e.target && ["INPUT", "TEXTAREA"].includes(e.target.tagName)) return;
      if (e.key === "/") {
        e.preventDefault();
        if (wallOpen) setWallSearchMode(true);
        else document.getElementById("study-search")?.focus();
      } else if (e.key === " ") {
        e.preventDefault();
        scrubberCtrl.togglePause();
      } else if (e.key.toLowerCase() === "c") {
        state.studioMode = state.studioMode === "compare" ? "after" : "compare";
        syncURL();
        const p = PATTERNS.find((x) => x.id === state.activeId);
        if (p) mountStudioStage(p, { animateSettle: true });
        sharedPills.studioMode?.update();
        foley.playTick(1460);
      } else if (e.key === "ArrowRight") {
        stepStudy(1);
      } else if (e.key === "ArrowLeft") {
        stepStudy(-1);
      }
    });
  }
  function boot() {
    const hasDeepLinkStudy = new URLSearchParams(window.location.search).has("study");
    hydrateFromURL();
    renderShell();
    playgroundCtrl = mountLivePlayground(document.getElementById("playground"), { getLang: () => state.lang });
    renderChapters();
    initEmotiveOrb();
    initSearch();
    const scrubberCtrl = initScrubber();
    initSharedPills();
    bindEvents(scrubberCtrl);
    selectStudioStudy(state.activeId, { animateSettle: false, updateURL: hasDeepLinkStudy });
    if (!hasDeepLinkStudy) {
      openExhibitionWall({ silent: true, instant: true });
    }
    syncLangUI();
  }
  boot();
})();
