/* Local viewing controls for the CodeFilm browser copies. The upstream setFrame
   interface is unchanged. Renderer workers using ?capture=1 get no controls. */
(() => {
  if (new URLSearchParams(location.search).get('capture')) return;
  window.localFilmPlayer = true;
  const {frames, sheet, still, label} = document.currentScript.dataset;
  if (!document.querySelector('meta[name="viewport"]')) {
    const m = document.createElement('meta');
    m.name = 'viewport';
    m.content = 'width=device-width,initial-scale=1';
    document.head.append(m);
  }
  const style = document.createElement('style');
  style.textContent = `
    html,body{width:100%!important;height:100%!important;margin:0!important;overflow:hidden!important;display:block!important}
    #viewer{color-scheme:dark;position:fixed;inset:0;background:#111514;color:#f4f5f3;display:grid;grid-template-rows:auto minmax(0,1fr) auto;z-index:1001;font:15px/1.45 system-ui,sans-serif}
    #viewer *{box-sizing:border-box}
    #viewer header,#viewer footer{width:min(100%,1200px);margin:auto;padding:12px 20px;display:flex;gap:12px;align-items:center;min-width:0}
    #viewer header span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1}
    #viewer a{color:#b6dacf;white-space:nowrap;text-underline-offset:3px}
    #viewer main{min-height:0;background:black;position:relative}
    #viewer main canvas{display:block!important;position:absolute!important;inset:0!important;width:100%!important;height:100%!important;object-fit:contain;transform:none!important}
    #viewer button,#viewer select{padding:8px;border:0;border-radius:6px;color:inherit;background:#29312e;font:inherit;cursor:pointer}
    #viewer button:hover{background:#384740}
    #viewer button:first-child{color:#17362b;background:#b6dacf}
    #viewer input{flex:1;min-width:65px;accent-color:#b6dacf;cursor:pointer;height:32px}
    #viewer output{font-variant-numeric:tabular-nums;text-align:right;min-width:104px}
    #viewer :focus-visible{outline:3px solid #f2c778;outline-offset:3px}
    #viewer footer{padding-bottom:max(14px,env(safe-area-inset-bottom))}
    @media(max-width:480px){#viewer header,#viewer footer{gap:8px;padding-inline:12px}#viewer footer{flex-wrap:wrap}#viewer input{flex-basis:100%;order:-1}#viewer output{margin-left:auto}}
  `;
  document.head.append(style);
  document.addEventListener('DOMContentLoaded', () => {
    const u = document.createElement('div'), layers = [...document.querySelectorAll('canvas')];
    u.id='viewer';u.lang='zh-CN';
    u.innerHTML = '<header><a href="../../../../index.html#styles">资料库</a><span></span><a class="frames">本地分镜</a></header><main></main><footer><button>播放</button><button>重播</button><select aria-label="播放速度"><option value=".25">0.25×</option><option value=".5">0.5×</option><option selected value="1">1×</option></select><input type="range" aria-label="播放进度" min="0"><output></output></footer>';
    const $=s=>u.querySelector(s);
    $('span').textContent = '风格 '+label+' · 无声预览'+(label==='30'?' · 备用画面':'');
    $('.frames').href = sheet;
    document.body.append(u);
    if(typeof window.setFrame!=='function'){
      $('main').innerHTML='<img alt="本地分镜" style="width:100%;height:100%;object-fit:contain">';
      $('img').src=sheet;
      $('footer').textContent='此浏览器未能启动渲染，当前显示本地分镜。';
      return;
    }
    $('main').append(...layers);
    const [play,replay] = u.querySelectorAll('button');
    const speed=$('select'),range=$('input'),out=$('output');
    const max=Number(frames)-1, motion=matchMedia('(prefers-reduced-motion: reduce)');
    range.max=max;
    let frame=-1, raf=0, from=0, startTime=0;
    function draw(n){
      if(frame===n)return;
      window.setFrame(n);
      frame=n; range.value=n;
      out.textContent=(n/60).toFixed(1)+' / '+(max/60).toFixed(1)+' 秒';
    }
    function stop(){
      cancelAnimationFrame(raf);raf=0;play.textContent='播放';
    }
    function tick(now){
      const n=Math.min(max,from+Math.floor(Math.max(0,now-startTime)*.06*Number(speed.value)));
      draw(n);
      if(n===max)stop();else raf=requestAnimationFrame(tick);
    }
    function run(){
      stop();if(frame===max)draw(0);
      from=frame;startTime=performance.now();play.textContent='暂停';raf=requestAnimationFrame(tick);
    }
    play.onclick=()=>raf?stop():run();
    replay.onclick=()=>{draw(0);run()};
    range.oninput=()=>{stop();draw(Number(range.value))};
    speed.onchange=()=>{if(raf)run()};
    motion.addEventListener('change',()=>{if(motion.matches)stop()});
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
    draw(motion.matches?Number(still):0);
    if(!motion.matches)run();
  }, {once:true});
})();
