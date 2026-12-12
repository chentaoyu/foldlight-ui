// Keep a single active study. Only the pinned drawing functions enter the atlas.
const studies=(()=>{
 const gestures={
  '1.7':'点击标签切换','3.2':'左右拖动滑杆','3.3':'移动指针靠近按钮','3.4':'沿图标移动指针',
  '3.6':'在卡片上移动','5.1':'移动透镜','5.2':'左右移动玻璃','5.4':'移动放大镜取色',
  '5.6':'移动指针牵引点阵','6.2':'沿曲线移动取值','6.6':'左右拖动波形',
  '8.1':'点击拨动开关','8.3':'点按键帽','9.1':'在光球上移动','9.4':'点击 Accept 采纳修改'
 }
 const tag=id=>'<span class="studyTag">'+(gestures[id.slice(1)]?'可操作':'时间轴')+'</span>'
 const modes={before:'基础',after:'效果',compare:'对照'}
 let loading,player,material,mode,slow=false
 function load(){
   if(typeof studyEngine!=='undefined')return Promise.resolve(studyEngine)
   if(!loading)loading=new Promise((resolve,reject)=>{
     const el=document.createElement('script')
     el.src='study-engine.js'
     el.onerror=()=>{el.remove();loading=null;reject(Error('演示文件未载入，请检查本地文件后重试。'))}
     el.onload=()=>typeof studyEngine==='undefined'?el.onerror():resolve(studyEngine)
     document.head.append(el)
   })
   return loading
 }
 function dispose(){
   player?.destroy();player=null;material=null
   $('#cMove').hidden=$('#backMaterial').hidden=true
   dlg.classList.remove('studyDialog')
 }
 function switchTo(id,focus){
   active=id
   $('#result').textContent=''
   detail(list[id])
   dlg.scrollTop=0
   focus.focus({preventScroll:true})
   body.getAnimations().forEach(a=>a.cancel())
   if(!reduced.matches)body.animate([{opacity:.45},{opacity:1}],{duration:160,easing:'ease-out'})
 }
 function fromMaterial(id,demo){
   material={id,angle:$('#angle').value,offset:dlg.scrollTop}
   switchTo(demo,$('#title'))
 }
 function navigation(id){
   const ids=Array.from(results.querySelectorAll('.grid.C [data-id]'),el=>el.dataset.id)
   const nav=$('#cMove'),back=$('#backMaterial')
   nav.hidden=!!material||!ids.includes(id)||ids.length<2
   nav.onclick=e=>{
     if(!e.target.matches('button')||dlg.classList.contains('closing'))return
     const next=(ids.indexOf(id)+ids.length+Number(e.target.dataset.step))%ids.length
     switchTo(ids[next],e.target)
   }
   back.hidden=!material
   back.onclick=()=>{
     const previous=material
     dispose()
     switchTo(previous.id,$('#title'))
     const angle=$('#angle')
     angle.value=previous.angle;angle.oninput()
     dlg.scrollTop=previous.offset
     $('#tryStudy').focus({preventScroll:true})
   }
 }
 const markup='<section id="cStudy" aria-label="进阶交互预览">'+
   '<div class="cTop"><span id="cHint"></span><div id="cMode" role="group" aria-label="预览方式">'+
   Object.entries(modes).map(([k,l])=>'<button data-mode="'+k+'">'+l+'</button>').join('')+'</div></div>'+
   '<div id="cStage" aria-busy="true"></div>'+
   '<div id="cControls"><button id="cPlay"></button><button id="cRestart">重播</button>'+
   '<input id="cTime" type="range" step="0.01" min="0" max="6" value="0" aria-label="动画进度（秒）">'+
   '<span id="cClock" aria-hidden="true"></span><button id="cSlow">¼× 慢放</button></div>'+
   '<div class="cInfo"><p id="cDescription"></p><small id="cAlternative"></small></div>'+
   '<details id="cNotes"><summary>原作者说明与示例代码</summary><small id="cMeta"></small><p id="cPrompt"></p>'+
   '<pre tabindex="0" aria-label="示例代码"></pre><button id="cCopy">复制中文说明</button></details></section>'
 // Each original drawing has a 560 × 350 artboard. Scope its CSS and SVG IDs
 // to the pane so two copies do not inherit atlas styles or reference each other.
 function createPane(pane,engine,num,variant,wake,onLoss){
   const spec=engine.patterns[num],shadow=pane.attachShadow({mode:'open'})
   shadow.innerHTML='<style>:host{position:relative;font:16px/normal vc-latin,system-ui,sans-serif;--font-mono:vc-mono,monospace}'+
     '*{box-sizing:border-box;margin:0;padding:0}button{font:inherit}'+
     '#art{position:absolute;inset:0 auto auto 0;overflow:hidden;display:flex;align-items:center;justify-content:center;width:560px;height:350px;transform-origin:left top}'+
     ':focus-visible{outline:3px solid #527bff;outline-offset:2px}'+
     (variant==='before'?'*{transition:none!important}':'')+
     '@media(prefers-reduced-motion:reduce){*{transition:none!important}}</style><div id="art"></div>'
   const art=shadow.querySelector('#art')
   pane.dataset.theme=spec.theme
   const result=engine.demos[num](art)
   if(num==='9.6'){
     // Repainting pieces of the gradient behind the changing blur can shift
     // color rounding. Keep the static gradient separate from the moving box.
     const stage=art.firstElementChild,backdrop=document.createElement('div')
     backdrop.style.cssText='position:absolute;inset:0;pointer-events:none;transform:translateZ(0)'
     backdrop.style.background=stage.style.background
     stage.style.background='none'
     stage.prepend(backdrop)
   }
   const draw=typeof result==='function'?result:result.tick
   const scale=width=>{art.style.transform='scale('+(width/560)+')'}
   const size=new ResizeObserver(entries=>scale(entries[0].contentRect.width))
   scale(pane.clientWidth)
   size.observe(pane)
   if(gestures[num]){
     pane.dataset.interactive=''
     // The original click surfaces include divs. Give keyboard users the same action.
     if(['1.7','8.1','8.3'].includes(num))for(const b of art.querySelectorAll('[data-interactive]')){
       b.setAttribute('role','button');b.tabIndex=0
       if(!b.textContent.trim())b.setAttribute('aria-label',gestures[num])
       b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();b.click()}}
     }
     for(const event of ['pointerdown','pointermove','pointerleave','pointercancel','click']){
       pane.addEventListener(event,wake,true)
     }
   }
   const canvas=art.querySelector('canvas')
   canvas?.addEventListener('webglcontextlost',onLoss)
   const fallback=['5.1','5.2','9.1'].includes(num)&&!!canvas?.getContext('2d')
   return {art,pane,fallback,tick:t=>draw(engine.time(num,t,variant),variant),
     destroy(){size.disconnect();canvas?.removeEventListener('webglcontextlost',onLoss);result.destroy?.();pane.remove()}}
 }
 function mount([id,group,title,desc,alternative]){
   const auto=player?player.running:!reduced.matches
   player?.destroy()
   dlg.classList.add('studyDialog')
   navigation(id)
   body.innerHTML=markup
   const root=$('#cStudy'),stage=$('#cStage'),hint=$('#cHint'),time=$('#cTime'),clock=$('#cClock')
   const play=$('#cPlay'),restart=$('#cRestart'),speed=$('#cSlow'),selector=$('#cMode')
   const num=id.slice(1)
   root.dataset.study=id
   itemPrompts.studyReady(false)
   hint.textContent='正在载入本地演示…'
   $('#cDescription').textContent=desc
   $('#cAlternative').textContent='简化建议　'+alternative
   mode??=window.innerWidth>=740?'compare':'after'
   let engine,panes=[],frame=0,last=0,until=0,visible=true,changed=false
   let t=auto?0:2.35,run=auto
   const duration=6,watch=new IntersectionObserver(entries=>{
     visible=entries.at(-1).isIntersecting;schedule()
   })
   const current=()=>player===control&&root.isConnected
   function clear(){
     cancelAnimationFrame(frame);frame=0;last=until=0
     panes.forEach(p=>p.destroy());panes=[];stage.replaceChildren()
   }
   const control=player={
     get running(){return run},
     destroy(){
       clear();watch.disconnect()
       reduced.removeEventListener('change',motionChange)
       document.removeEventListener('visibilitychange',schedule)
     }
   }
   function controls(){
     play.textContent=run?'暂停':'播放'
     speed.setAttribute('aria-pressed',slow)
     for(const b of selector.children)b.setAttribute('aria-pressed',b.dataset.mode===mode)
     for(const el of [play,restart,time,speed,...selector.children])el.disabled=!panes.length
   }
   function error(){
     if(!current())return
     clear();controls();stage.setAttribute('aria-busy','false')
     hint.textContent='演示暂时无法显示，请检查本地文件或图形支持。'
     itemPrompts.studyReady(true)
     stage.innerHTML='<button id="cRetry">重新载入</button>'
     $('#cRetry').onclick=()=>{mount(list[id]);$('#title').focus({preventScroll:true})}
   }
   function paint(){
     const str=t.toFixed(2)
     if(time.value!==str)time.value=str
     clock.textContent=str+' / 6 s'
     try{for(const p of panes)p.tick(Math.min(t,duration-.001))}
     catch(e){console.warn(e);error()}
   }
   function schedule(){
     if(!current())return
     if(!visible||document.hidden||!panes.length||dlg.classList.contains('closing')||(!run&&performance.now()>=until)){
       cancelAnimationFrame(frame);frame=0;last=0;return
     }
     if(!frame)frame=requestAnimationFrame(now=>{
       frame=0
       if(run&&last)t=(t+Math.min(.06,(now-last)/1000)*(slow?.25:1))%duration
       paint();last=now;schedule()
     })
   }
   let mirroring=false
   function wake(e){
     if(mirroring)return
     if(e.type==='click')changed=true
     // Forward actions only between matching controls in this pair. No synthetic
     // page or window events. A physical pointerup already reaches both panes.
     const src=panes.find(p=>p.pane===e.currentTarget)
     const dst=panes.find(p=>p!==src)
     if(src&&dst){
       mirroring=true
       try{
         if(e.type==='click'){
           const controls=art=>Array.from(art.querySelectorAll('[data-interactive]'))
           const target=e.composedPath().find(el=>el.dataset?.interactive==='true')
           if(target)controls(dst.art)[controls(src.art).indexOf(target)]?.click()
         }else{
           const a=src.art.getBoundingClientRect(),b=dst.art.getBoundingClientRect()
           if(a.width&&a.height)dst.art.dispatchEvent(new PointerEvent(
             e.type==='pointercancel'?'pointerleave':e.type,{
               clientX:b.left+(e.clientX-a.left)*b.width/a.width,
               clientY:b.top+(e.clientY-a.top)*b.height/a.height,
               pointerType:e.pointerType,buttons:e.buttons
             }))
         }
       }finally{mirroring=false}
     }
     // Only animate manual input for its settling time if playback is paused.
     until=performance.now()+520;schedule()
   }
   function render(){
     clear();changed=false
     stage.dataset.view=mode
     for(const variant of mode==='compare'?['before','after']:[mode]){
       const panel=document.createElement('div')
       panel.className='cPanel';panel.dataset.variant=variant
       panel.innerHTML='<small>'+modes[variant]+'</small><div class="cCanvas" role="group" aria-label="'+modes[variant]+'演示"></div>'
       stage.append(panel)
       try{panes.push(createPane(panel.lastElementChild,engine,num,variant,wake,error))}
       catch(e){console.warn(e);error();return}
     }
     hint.textContent=panes.some(p=>p.fallback)?'当前设备使用简化画面，完整交互需要 WebGL 2':
       gestures[num]?'可操作 · '+gestures[num]+(mode==='compare'?'（两侧同步）':''):'时间轴 · 拖动进度查看细节'
     stage.setAttribute('aria-busy','false')
     controls();paint();schedule()
   }
   function motionChange(){
     if(reduced.matches){run=false;until=0;controls();schedule()}
   }
   controls()
   load().then(api=>{
     if(!current())return
     engine=api
     const spec=engine.patterns[num]
     $('#cMeta').textContent='Continuity Craft '+num+' · '+spec.curve+' · '+spec.duration
     $('#cPrompt').textContent=spec.promptZh
     $('#cNotes pre').textContent=spec.code
     itemPrompts.studyReady(true)
     $('#cCopy').onclick=async()=>{
       try{await navigator.clipboard.writeText(spec.promptZh);if(current())$('#result').textContent='已复制中文说明'}
       catch{
         if(!current())return
         const range=document.createRange();range.selectNodeContents($('#cPrompt'))
         getSelection().removeAllRanges();getSelection().addRange(range)
         $('#result').textContent='请复制所选文字'
       }
     }
     play.onclick=()=>{run=!run;controls();schedule()}
     restart.onclick=()=>{t=0;run=true;render()}
     time.oninput=()=>{
       t=+time.value;run=false;until=0
       if(changed)render()
       else{controls();paint();schedule()}
     }
     speed.onclick=()=>{slow=!slow;controls()}
     selector.onclick=e=>{
       if(!e.target.dataset.mode||e.target.dataset.mode===mode)return
       mode=e.target.dataset.mode;render()
       if(!reduced.matches)stage.animate([{opacity:.58},{opacity:1}],{duration:140})
     }
     watch.observe(stage)
     reduced.addEventListener('change',motionChange)
     document.addEventListener('visibilitychange',schedule)
     if(reduced.matches)run=false
     render()
   }).catch(error)
 }
 return {tag,mount,dispose,fromMaterial}
})()
