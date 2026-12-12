'use strict'
const $=s=>document.querySelector(s)
const list=Object.fromEntries(atlasData.map(r=>[r[0],r]))
const types={S:'页面风格',F:'字体排版',V:'图表风格',T:'明暗配色',M:'表面材质',A:'常用动效',C:'进阶交互',P:'粒子特效',R:'搭配示例'}
const tips={V:(chartModel.sample.market?'可选案例 · 市场日报 · ':'通用示例 · ')+chartModel.sample.badge+'。选一种图形比较风格，点开可取值、查明细或试「页面预览」。',F:'输入标题同步试字。点开看完整排版，可混搭正文字和数字，调字号、字重、字距与行高。',P:'点开试 10 个粒子动画，可暂停、重播、调整速度和密度。加入组合只保存效果编号。',S:'点开构图样张，查看适合的项目和控件细节。',T:'每组包含底色、字色和强调色，可与任意风格搭配。',M:'点开材质样张，移动指针或滑杆比较角度。点「试用」可在原处切换到关联效果。',A:'点开可播放、反向、慢放或拖动进度。动画演示关键帧。',C:'点开即在本页演示。可拖动时间轴、慢放或对照基础版。标有「可操作」的画面还能直接点击或拖动。',R:'每组用风格样张作封面，点开可查看并选用配方。'}
const order=['S16','S01','S12','S10','S02','S03','S26','S30','S06','S15','S11','S08']
const q=$('#q'),dlg=$('dialog'),body=$('.content'),apply=$('#apply'),results=$('#results'),reduced=matchMedia('(prefers-reduced-motion:reduce)')
const groupName=row=>row[1], inType=k=>atlasData.filter(r=>r[0][0]===k)
const name=id=>id+' '+list[id][2]
const nameList=ids=>ids.map(name).join(' · ')
let chosen=[],current='S',group='',active='',lastFocus=null,enter=null,frame,playing=false,slow=false
const init=location.hash.slice(1)||new URLSearchParams(location.search).get('view')||''
if(Object.hasOwn(types,init))current=init
if(Object.hasOwn(list,init))current=init[0]
try{const stored=JSON.parse(localStorage.getItem('visual-atlas-01')||'[]')
 if(Array.isArray(stored))chosen=stored.filter(id=>Object.hasOwn(list,id)&&id[0]!=='R')}catch{}
function sync(){
 try{localStorage.setItem('visual-atlas-01',JSON.stringify(chosen))}catch{}
 $('#num').textContent=chosen.length
 $('#num').classList.toggle('on',!!chosen.length)
 results.querySelectorAll('[data-id]').forEach(b=>b.querySelector('em').textContent=chosen.includes(b.dataset.id)?'已选':'')
}
function art(r){
 const id=r[0]
 switch(id[0]){
 case 'V':return charts.card(r)
 case 'F':return typeDemo.card(r)
 case 'S':return styleArt(id)
 case 'M':return materialArt(id)
 case 'P':return particleDemo.card(id)
 case 'A':return motionArt(id,motionReferenceFrames[id]??(isLoadingPreview(r[4])?.43:id==='A04'?.14:id==='A24'?.68:.8))
 case 'C':return studies.tag(id)
 case 'T':return paletteArt(r)
 case 'R':return styleArt(r[3].split(' ')[0])
 }
}
function matches(r,s){
 const term=s.replace(/风(格)?$/,'')||s,alt=Object.hasOwn(aliases,term)?aliases[term]:''
 const author=motionSources[r[0]]?.author||''
 const flat=(r.join(' ')+' '+author+(r[0][0]==='R'?nameList(r[3].split(' ')):'')).toLowerCase()
 return flat.includes(term)||(alt&&(alt.split(' ').includes(r[0])||(['F','V'].includes(alt)?r[0][0]===alt:['P','ACP'].includes(alt)?alt.includes(r[0][0])||r[0]==='C5.6':flat.includes(alt))))
}
// Badges reflect dated tests of individual samples. Never infer a pass from a
// category, a selection, or the mere presence of a catalog ID.
const receipts=(()=>{
 const data=window.atlasTested
 function mark(variance){
   const label=variance?'AI 已验证 · 有轻微色差':'AI 已验证'
   return '<span class="proofMark'+(variance?' variance':'')+'" role="img" aria-label="'+label+'" title="'+label+' · 点开卡片查看范围"><svg width="12" height="12" viewBox="0 0 14 14" aria-hidden="true"><path d="m2.5 7 3 3 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>'
 }
 // Include the source and referenced catalog entries in the receipt.
 function stamp(r){
   const ids=(r[0][0]==='R'?r[3]:r[0][0]==='V'?r[4]:'').split(' ').filter(Boolean)
   const records=[r,...ids.map(id=>list[id])]
   if(motionSources[r[0]])records.push(motionSources[r[0]])
   const str=JSON.stringify(records)
   let hash=2166136261
   for(let i=0;i<str.length;i++)hash=Math.imul(hash^str.charCodeAt(i),16777619)
   return (hash>>>0).toString(16)
 }
 function tested(r){
   if(!r||data?.version!==1||!data.date||!data.chrome)return null
   const result=data.items?.[r[0]]
   if(result?.status!=='pass'||!result.sample||!result.shot||result.stamp!==stamp(r))return null
   if(r[0][0]==='V'&&chartModel.sample.market&&!(result.market&&result.marketShot))return null
   return result
 }
 function count(rows){
   const label=$('#proofCount'),verified=rows.map(tested).filter(Boolean),n=verified.length
   const count=verified.filter(test=>test.variance).length
   label.hidden=!n
   label.innerHTML=n?mark(count===n)+'<span>AI 已验证 <b>'+n+' / '+rows.length+'</b></span>'+
     (count?'<span class="varianceCount">'+(count===n?'':mark(true)+' ')+'轻微色差 '+count+' 项</span>':''):''
   for(const icon of label.querySelectorAll('.proofMark'))icon.setAttribute('aria-hidden','true')
 }
 function explain(r){
   const result=tested(r),panel=$('#proofPanel')
   panel.open=false
   panel.hidden=!result
   if(!result)return
   const k=r[0][0],sample=k==='V'&&chartModel.sample.market?result.market:result.sample
   panel.classList.toggle('hasVariance',!!result.variance)
   panel.querySelector('summary').textContent=result.variance?'AI 已验证 · 有轻微色差':'AI 已验证 · 查看测试范围'
   $('#proofWhen').textContent=r[0]+'　·　'+(result.date||data.date)+'　·　Codex / Chrome '+data.chrome
   $('#proofWhat').textContent='实测'+sample+'。复制提示词，用其中的链接重开后，文本和参数一致。'+
      (result.variance?'部分复测中，少量像素的颜色通道相差 1 级（满量程 255）。':'这组主预览截图逐像素一致。')+
      (result.motion?'另调节进度，确认画面随之变化。':'')+
      (result.css==='text'?'另用复制的 CSS 在相同字库和行宽下单独渲染标题和一段正文，默认与手调两组均逐像素一致。':
       result.css==='surface'?'另用复制的 CSS 在相同底景上重绘材质，0° 和 14° 的表面区域均逐像素一致，不含中央图标。':'')
   $('#proofLimits').textContent='截图取自 1280 × 1024、1 倍像素密度，已开启减少动态效果。'+
     (k==='R'?'封面只代表主风格。':'')+'验证仅限这次样张，未覆盖所有组合、其他 AI 生成的页面或实机表现。'
 }
 return {mark:r=>{const result=tested(r);return result?mark(result.variance):''},count,explain}
})()
function draw(withMove=true){
 const s=q.value.trim().toLowerCase()
 for(const b of $('#kinds').children)b.setAttribute('aria-pressed',!s&&b.dataset.k===current)
 $('#groups').hidden=!!s
 $('#groups').style.display=s?'none':''
 let all=s?atlasData.filter(r=>matches(r,s)):inType(current).filter(r=>!group||group===r[1])
 if(!s&&!group&&current==='S')all=order.map(id=>list[id]).filter(Boolean).concat(all.filter(r=>!order.includes(r[0])))
 receipts.count(all)
 $('#hint').textContent=s?'在全部分类找到 '+all.length+' 项。'+(all.length?'':'可换个关键词，或点上方分类回到目录。'):tips[current]
 results.innerHTML=Object.entries(types).map(([k,label])=>{
   const rows=all.filter(r=>r[0][0]===k)
   return rows.length?(s?'<h3>'+label+'</h3>':'')+'<div class="grid '+k+'">'+rows.map(r=>{
    const note=k==='R'?r[3].split(' ').slice(0,3).map(key=>list[key][2]).join(' · '):r[3]
    return '<button class="tile" data-id="'+r[0]+'">'+art(r)+'<span class="headline"><strong>'+r[2]+'</strong><em></em><small>'+r[0]+receipts.mark(r)+'</small></span><span class="note">'+note+'</span></button>'
   }).join('')+'</div>':''
 }).join('')
 charts.refresh()
 typeDemo.refresh()
 sync()
 results.getAnimations().forEach(a=>a.cancel())
 if(withMove&&!reduced.matches)results.animate([{opacity:.36,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:170,easing:'ease-out'})
}
function category(k){
 current=k;group='';q.value=''
 const subs=[...new Set(inType(k).map(groupName))]
 $('#groups').innerHTML=subs.length===1?'':['',...subs].map(x=>'<button aria-pressed="'+(!x)+'" data-group="'+x+'">'+(x||'全部')+'</button>').join('')
 draw()
}
$('#kinds').innerHTML=Object.entries(types).map(([k,name])=>'<button data-k="'+k+'">'+name+'<sub>'+inType(k).length+'</sub></button>').join('')
$('#kinds').onclick=e=>{const b=e.target.closest('button');if(b)category(b.dataset.k)}
$('#groups').onclick=e=>{const b=e.target.closest('button');if(!b)return
 group=b.dataset.group;for(const c of b.parentElement.children)c.setAttribute('aria-pressed',b===c);draw()}
q.oninput=e=>{if(!e.isComposing)draw(false)}
q.oncompositionend=()=>draw(false)
$('#top').onclick=()=>{q.focus({preventScroll:true});scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'})}

function stop(){
 cancelAnimationFrame(frame);playing=false
 if($('#play'))$('#play').textContent=reduced.matches?'看终态':Number($('#progress').value)>=100?'重播':'播放'
}
function show(id,origin){
 studies.dispose()
 charts.dispose()
 dlg.classList.toggle('chartDialog',id[0]==='V')
 dlg.classList.toggle('typeDialog',id[0]==='F')
 $('#fMove').hidden=true
 lastFocus=origin
 enter?.cancel()
 dlg.classList.remove('closing')
 particleDemo.dispose();stop();active=id
 $('#itemMove').hidden=true
 $('#result').textContent=''
 apply.disabled=false
 if(!Object.hasOwn(list,id)){itemPrompts.open(null);receipts.explain(null)}
 if(id==='pick')picks()
 else if(id==='updates')showUpdates()
 else detail(list[id])
 document.documentElement.classList.add('lock')
 dlg.showModal()
 $('#title').focus({preventScroll:true})
 dlg.scrollTop=0
 if(!reduced.matches)enter=dlg.animate([{opacity:0,transform:'translateY(14px) scale(.985)'},{opacity:1,transform:'none'}],{duration:180,easing:'ease-out'})
}
function closeDialog(){
 if(dlg.classList.contains('closing'))return
 particleDemo.dispose();stop()
 const style=getComputedStyle(dlg),from={opacity:style.opacity,transform:style.transform}
 enter?.cancel()
 dlg.classList.add('closing')
 function finish(){
   if(!dlg.classList.contains('closing'))return
   dlg.close();studies.dispose();charts.dispose();active='';document.documentElement.classList.remove('lock')
   dlg.classList.remove('closing')
   lastFocus?.focus({preventScroll:true})
 }
 if(reduced.matches||document.hidden)finish()
 else{enter=dlg.animate([from,{opacity:0,transform:'translateY(10px)'}],{duration:140,easing:'ease-in'});enter.onfinish=finish}
}
$('#close').onclick=closeDialog
// Reserve room for both sticky rows when a field scrolls into focus.
const dialogRows = new ResizeObserver(entries=>{
  for(const {target} of entries){
    const edge = target.classList.contains('head')?'--top':'--bottom'
    dlg.style.setProperty(edge,(target.offsetHeight+5)+'px')
  }
})
dialogRows.observe(dlg.querySelector('.head'))
dialogRows.observe(dlg.querySelector('.actions'))
dlg.oncancel=e=>{e.preventDefault();closeDialog()}
const outside=e=>{const r=dlg.getBoundingClientRect();return e.target===dlg&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)}
let out=false
// Returning false here would cancel the browser's mouse handling on every control.
dlg.addEventListener('pointerdown',e=>{out=outside(e)})
dlg.onclick=e=>{if(out&&outside(e))closeDialog()}
$('#picks').onclick=e=>show('pick',e.currentTarget)
results.onclick=e=>{const b=e.target.closest('[data-id]');if(b)show(b.dataset.id,b)}
function actionText(id){
 const k=id[0],old=chosen.find(x=>x[0]===k)
 if(typeDemo.dirty(id))return '保存调整'
 return k==='R'?(chosen.some(x=>!'FV'.includes(x[0]))?'用此组替换':'选用此组'):chosen.includes(id)?'从组合移除':old&&'STMF'.includes(k)?'替换 '+old:'加入组合'
}
function appendMotionSource(source){
 const term=document.createElement('dt'),value=document.createElement('dd')
 term.textContent='来源'
 value.textContent=source.author
 for(const [label,url] of [source.demo,source.repo,source.alternate].filter(Boolean)){
   const link=document.createElement('a')
   link.href=url
   link.textContent=label
   link.target='_blank'
   link.rel='noopener noreferrer'
   value.append(' · ',link)
 }
 body.querySelector('dl').append(term,value)
}
function detail(r){
 const [id,g,title,a,b,c,d,ref]=r,k=id[0]
 itemPrompts.open(id)
 receipts.explain(r)
 setupNavigation(id)
 $('#code').textContent=id+'   /   '+g
 $('#title').textContent=title
 let fields=[],inner=art(r)
 const demo=k==='M'&&ref!=='—'?ref:null,source=motionSources[id]
 if(k==='S')fields=[['特征',a],['适用',b],['控件',c]]
 if(k==='T')fields=[['配色',a],['底 / 字 / 强调',b],['适用',c]]
 if(k==='M'){
  inner+='<div class="materialTools"><label for="angle">角度</label><input aria-label="材质角度" id="angle" type="range" min="0" max="100" step="2" value="50"><span id="angleValue" aria-hidden="true"></span><button id="resetAngle">复位</button></div>'
  fields=[['外观',a],['适用',b],['动态建议',c],['降级',d]]
  inner+='<small>左右拖动画面或滑杆调整角度。'+(id==='M02'?'点下方「试用」体验 WebGL 折射。':'')+'</small>'
 }
 if(k==='P'){
   inner=particleDemo.markup
   fields=[['试一试',b],['适用',c],['静态替代',d]]
 }
 if(k==='F')inner=typeDemo.demo
 if(k==='A'){
  const rhythm=source?'离线样张 '+parseInt(b,10)+' ms。按项目的进入、就绪或操作时点触发。':isLoadingPreview(b)?'样张 '+parseInt(b,10)+' ms。实际界面随任务状态更新。':b==='跟随'?'随位置变化。用滑杆模拟滚动。':'建议 '+b+' ms，可按项目微调'
  fields=[['触发',a],['节奏',rhythm],['静态替代',c]]
  const stageLabel=id==='A39'?'选择涟漪起点并切换画面':'试播'+title
  inner='<button aria-label="'+stageLabel+'" id="motionStage">'+motionArt(id,reduced.matches?1:0)+'</button><div class="transport"><input type="range" id="progress" value="'+(reduced.matches?100:0)+'" aria-label="动效进度"><button id="play">播放</button><button id="rev">反向</button><button id="slow" aria-pressed="'+slow+'">慢放 ¼×</button></div>'
  if(id==='A39'){
   fields.push(['试用','在画面上点按以换图。播放中点按可反向。用键盘操作时从默认位置开始。'])
   inner+='<input hidden type="range" id="rippleX" min="0" max="360" value="'+defaultRippleOrigin[0]+'">'
     +'<input hidden type="range" id="rippleY" min="0" max="192" value="'+defaultRippleOrigin[1]+'">'
  }
 }
 if(k==='R')fields=[['组合',nameList(a.split(' '))],['范围',b],['说明','封面仅示意主风格，选用时保留已选字体和图表。选用后可在“我的组合”移除单项或回目录替换。']]
 body.innerHTML=inner+'<dl>'+fields.map(([k,v])=>'<dt>'+k+'</dt><dd>'+v+'</dd>').join('')+'</dl>'+(demo?'<button class="signal" id="tryStudy">试用 '+name(demo)+'</button>':'')
 if(source)appendMotionSource(source)
 apply.textContent=actionText(id)
 apply.onclick=()=>{
   const update=typeDemo.dirty(id)
   if(k==='R')chosen=a.split(' ').concat(chosen.filter(x=>'FV'.includes(x[0])))
   else if(chosen.includes(id)&&!update)chosen=chosen.filter(x=>x!==id)
   else chosen=chosen.filter(x=>!('STMF'.includes(k)&&x[0]===k)).concat(id)
   if(chosen.includes(id))typeDemo.store(id)
   sync();apply.textContent=actionText(id)
   $('#result').textContent=(k==='R'?'已选此组':update?'已保存调整':chosen.includes(id)?'已添加':'已移除')+' · '+chosen.length+' 项'
   if(k==='R'){apply.textContent='查看组合';apply.onclick=()=>show('pick',lastFocus)}
 }
 if(demo)$('#tryStudy').onclick=()=>studies.fromMaterial(id,demo)
 if(k==='C')studies.mount(r)
 if(k==='A')timeline(id,b)
 if(k==='M')surface()
 if(k==='P')particleDemo.mount(id)
 if(k==='F')typeDemo.mount(r)
 if(k==='V')charts.mount(r)
}
// The font, chart and study panels manage their own comparison state.
function setupNavigation(id){
  const nav = $('#itemMove')
  nav.hidden = true
  if('FVC'.includes(id[0]))return
  const ids = Array.from(results.querySelectorAll('.grid.'+id[0]+' [data-id]'), b=>b.dataset.id)
  if(ids.length<2 || !ids.includes(id))return
  nav.hidden = false
  nav.onclick = e=>{
    const step = Number(e.target.dataset.step)
    if(!step || dlg.classList.contains('closing'))return
    const angle = $('#angle')?.value
    stop()
    particleDemo.dispose()
    active = ids[(ids.indexOf(id)+step+ids.length)%ids.length]
    $('#result').textContent = ''
    detail(list[active])
    if(angle!=null){
      $('#angle').value = angle
      $('#angle').oninput()
    }
    dlg.scrollTop = 0
    e.target.focus({preventScroll:true})
    body.getAnimations().forEach(a=>a.cancel())
    if(!reduced.matches)body.animate([{opacity:.5},{opacity:1}],{duration:145,easing:'ease-out'})
  }
}

function surface(){
  const art = body.querySelector('.surface')
  const slider = $('#angle')
  const value = $('#angleValue')
  let dragStart
  function paint(x,y=0){
    const angle = (x-50)/2
    art.style.setProperty('--p',x+'%')
    art.style.setProperty('--ang',angle+'deg')
    art.style.setProperty('--tilt',y+'deg')
  }
  function update(){
    paint(+slider.value)
    value.textContent = (slider.value-50)/2+'°'
    slider.style.setProperty('--position',slider.value+'%')
    slider.setAttribute('aria-valuetext',value.textContent)
  }
  slider.oninput = update
  $('#resetAngle').onclick = ()=>{slider.value=50;update()}
  art.onpointerdown = e=>{
    if(!e.isPrimary || e.button!==0)return
    dragStart = slider.value
    art.setPointerCapture(e.pointerId)
  }
  art.onpointermove = e=>{
    const r = art.getBoundingClientRect()
    const x = 100*clamp((e.clientX-r.left)/r.width)
    if(art.hasPointerCapture(e.pointerId)){
      slider.value = x
      update()
    } else if(!reduced.matches && e.pointerType==='mouse' && !e.buttons){
      // Hover adds a small vertical tilt without changing the selected angle.
      paint(+slider.value,14*(.5-(e.clientY-r.top)/r.height))
    }
  }
  art.onpointercancel = e=>{
    if(art.hasPointerCapture(e.pointerId))slider.value=dragStart
    update()
  }
  art.onlostpointercapture = art.onpointerleave = update
  let wheelRemainder = 0
  function wheel(e){
    if(e.ctrlKey || Math.abs(e.deltaX)<=Math.abs(e.deltaY))return
    const scale = e.deltaMode===0 ? 100/e.currentTarget.clientWidth : 2
    const x = 100*clamp((+slider.value+wheelRemainder+e.deltaX*scale)/100)
    slider.value = x
    wheelRemainder = x-slider.value
    update()
  }
  art.addEventListener('wheel',wheel,{passive:true})
  slider.addEventListener('wheel',wheel,{passive:true})
  update()
}
function timeline(id,ms){
 const prog=$('#progress'),play=$('#play'),rev=$('#rev'),rate=$('#slow')
 const stage=$('#motionStage')
 const ripple=id==='A39'?[$('#rippleX'),$('#rippleY')]:null
 const duration=parseInt(ms,10)||650
 let dirNow=1,point
 const paint=t=>{
   prog.value=t*100
   stage.innerHTML=motionArt(id,t,ripple?ripple.map(axis=>Number(axis.value)):point)
 }
 function tick(dir,autoRelease=false){
   dirNow=dir
   stop()
   let start=+prog.value/100
   if(reduced.matches){paint(dir===1?1:0);return}
   if(dir===1&&start===1)start=0
   if(dir===-1&&start===0)start=1
   playing=true;play.textContent='暂停'
   let at
   const step=time=>{
    at??=time
    let t=clamp(start+dir*(time-at)/(duration*(slow?4:1)))
    paint(t)
    if(dir===1?t===1:t===0){
      stop()
      if(autoRelease&&dir===1&&id==='A03')tick(-1)
    }
    else frame=requestAnimationFrame(step)
   }
   frame=requestAnimationFrame(step)
 }
 prog.oninput=()=>{stop();paint(+prog.value/100)}
 play.onclick=()=>playing?stop():tick(1,true)
 rev.onclick=()=>tick(-1)
 rate.onclick=()=>{stop();slow=!slow;rate.setAttribute('aria-pressed',slow)}
 if(reduced.matches){play.textContent='看终态';rev.textContent='看初态';rate.disabled=true}
 else {
   function ready(){if(!document.hidden&&dlg.open){
    if(enter?.playState==='running')frame=requestAnimationFrame(ready)
    else tick(1,true)
   }}
   frame=requestAnimationFrame(ready)
 }
 stage.onclick=e=>{
   if(id==='A04'){
     const r=stage.getBoundingClientRect()
     point=e.detail?[Math.max(0,Math.min(146,(e.clientX-r.left)*360/r.width-107)),Math.max(0,Math.min(57,(e.clientY-r.top)*192/r.height-65))]:[73,28]
     paint(0);tick(1);return
   }
   if(id==='A03'){if(!e.detail)tick(1,true);return}
   if(ripple&&!playing&&(prog.value==='0'||prog.value==='100')){
     const bounds=stage.firstElementChild.getBoundingClientRect()
     const origin=e.detail?[
       Math.round(360*clamp((e.clientX-bounds.left)/bounds.width)),
       Math.round(192*clamp((e.clientY-bounds.top)/bounds.height))
     ]:defaultRippleOrigin
     ripple.forEach((axis,i)=>{axis.value=origin[i]})
   }
   tick(playing?-dirNow:(Number(prog.value)===100?-1:1))
 }
 const go=dir=>{
   stop()
   if(Number(prog.value)!==(dir===1?100:0))tick(dir)
 }
 if(id==='A01'||id==='A02'){
   stage.onpointerenter=e=>{if(e.pointerType==='mouse')go(1)}
   stage.onpointerleave=e=>{if(e.pointerType==='mouse')go(-1)}
 }
 if(id==='A03'){
   stage.onpointerdown=()=>go(1)
   stage.onpointerup=stage.onpointerleave=stage.onpointercancel=()=>go(-1)
 }
}
reduced.addEventListener('change',()=>{
 if(!reduced.matches&&!dlg.open)return
 if(reduced.matches){enter?.finish();stop()}
 if(dlg.open&&active[0]==='A')detail(list[active])
 if(dlg.open&&active[0]==='M')$('#angle').oninput()
})
document.addEventListener('visibilitychange',()=>{if(document.hidden){stop();if(dlg.classList.contains('closing'))enter?.finish()}})
function picks(){
 $('#code').textContent='视觉选型'
 $('#title').textContent='我的组合'
 const ids=Object.keys(types).flatMap(k=>chosen.filter(x=>x.startsWith(k)))
 const font=ids.find(id=>id[0]==='F')
 const v=ids.find(id=>id[0]==='V')
 const recipe=inType('R').find(r=>ids.length-Number(Boolean(v))-Number(Boolean(font))===r[3].split(' ').length&&r[3].split(' ').every(id=>ids.includes(id)))
 const brief='用 $visual-choice。根据本次产品、目标平台和核心任务做设计。只借用所选视觉参数及适用的交互，不带入案例内容、数据或功能。保留已定的布局和功能。采用 '+nameList(ids)+'。'+(font?typeDemo.caption(font):'')+(v?charts.caption(v):'')+(recipe?'以下搭配细节仅在对应控件已存在时参考。'+recipe[4]+'。':'')+'按项目内容做交互预览。默认先给 6 个首屏可截图评审的方向，等我选定或混搭后，保留原稿，沿该方向细化 5～6 版。同页试核心路径，定稿后再实现。轮数、数量和范围以本次要求为准。'
 body.innerHTML=ids.length?ids.map(id=>'<div class="item"><small>'+id+'</small>'+list[id][2]+'<button aria-label="移除'+list[id][2]+'" data-del="'+id+'">移除</button></div>').join('')+'<p><label for="brief">复制到新会话</label></p><textarea readonly id="brief"></textarea>':'<p>先选一种页面风格、配色或材质，再添加需要的动效。也可以从搭配示例开始。</p>'
 apply.disabled=!ids.length
 apply.textContent='复制组合'
 if(!ids.length)return
 $('#brief').value=brief
 body.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
    chosen=chosen.filter(x=>x!==b.dataset.del)
    sync();picks();$('#result').textContent='已移除 '+b.dataset.del
    ;(body.querySelectorAll('button')[Math.min(i,chosen.length-1)]||$('#close')).focus()
 })
 apply.onclick=async()=>{
  try{await navigator.clipboard.writeText(brief);$('#result').textContent='已复制'}
  catch{if($('#brief')){$('#brief').select();$('#result').textContent='请复制已选文字'}}
 }
}
// Compare catalog entries by ID. Reordering the catalog is not an update.
const updatesButton = $('#updates')
const snapshotKey = 'visual-atlas-catalog-01'
const snapshot = JSON.stringify(atlasData)
let baseline, changes = []

function readUpdates(){
  try {
    baseline = localStorage.getItem(snapshotKey)
    if(!baseline){
      localStorage.setItem(snapshotKey, snapshot)
      baseline = snapshot
    }
    if(baseline===snapshot)return
    const previous = new Map(JSON.parse(baseline).map(row=>[row[0],row]))
    for(const row of atlasData){
      const old = previous.get(row[0])
      if(!old) changes.push(['新增',row])
      else if(JSON.stringify(old)!==JSON.stringify(row)) changes.push(['调整',row])
      previous.delete(row[0])
    }
    for(const row of previous.values())changes.push(['移除',row])
    if(changes.length){
      updatesButton.classList.add('unread')
      updatesButton.textContent = '目录更新 · '+changes.length
    }
  } catch {
    baseline = null
    changes = []
  }
}

function showUpdates(){
  $('#code').textContent = Object.keys(types).length+' 类 · '+atlasData.length+' 项'
  $('#title').textContent = '目录更新'
  body.innerHTML = '<p></p><div></div><p><a class="updateLink" href="../../SKILL.md" target="_blank" rel="noopener">查看当前技能规则 ↗</a></p>'
  const summary = body.querySelector('p')
  const rows = body.querySelector('div')
  if(!changes.length){
    summary.textContent = baseline
      ? '当前目录已记录在此浏览器。下次打开或刷新后，这里会列出新增、调整和移除的条目。'
      : '无法读取或保存浏览器记录。刷新可查看当前目录。'
    apply.textContent = '刷新目录'
    apply.onclick = ()=>location.reload()
    return
  }
  summary.textContent = '与此浏览器上次记录的目录相比，有 '+changes.length+' 项变化。'
  for(const [kind,row] of changes){
    const item = document.createElement('div')
    item.className = 'item updateRow'
    const label = document.createElement('small')
    label.textContent = kind+' '+row[0]
    item.append(label, row[2])
    if(kind!=='移除'){
      const view = document.createElement('button')
      view.textContent = '试用'
      view.setAttribute('aria-label','试用 '+row[2])
      view.onclick = ()=>show(row[0],updatesButton)
      item.append(view)
    }
    rows.append(item)
  }
  apply.textContent = '全部标为已读'
  apply.onclick = ()=>{
    try {
      if(localStorage.getItem(snapshotKey)!==baseline){
        $('#result').textContent = '目录记录已变更，请刷新页面'
        return
      }
      localStorage.setItem(snapshotKey, snapshot)
      baseline = snapshot
      changes = []
      updatesButton.classList.remove('unread')
      updatesButton.textContent = '目录更新'
      closeDialog()
    } catch { $('#result').textContent = '浏览器未能保存已读记录' }
  }
}
updatesButton.onclick = ()=>show('updates',updatesButton)
readUpdates()
itemPrompts.wire()
charts.wire()
typeDemo.wire()
category(current)
if(document.documentElement.scrollHeight>innerHeight&&innerWidth===document.documentElement.clientWidth)document.documentElement.style.scrollbarGutter='auto'
if(Object.hasOwn(list,init)){
 const origin=results.querySelector('[data-id="'+init+'"]')
 origin.scrollIntoView({block:'center'})
 show(init,origin)
 itemPrompts.fromURL(init)
}
