const {themes,projects}=catalog
const ids=Object.keys(checkItems.items),num=i=>String(i+1).padStart(2,'0')
const labels=['消费观察','科技产业','城市研究']
const titles=['通勤半径里的新零售','算力需求如何改变机房选址','滨水空间的第二种用途','线下门店的库存节奏','从自动化走向人机协作','骑行网络连接了哪些街区','夜间消费的三个时段','开源工具的协作方式','新站点与周边步行路线','地方品牌走进社区','工业软件的更新周期','社区图书馆的周末客流']
const blurbs=['沿着日常消费路线，我们比较了各个时段的需求，记录了不同店铺的变化。','研究团队跟踪工具和基础设施，尝试解释它们如何影响下一阶段的生产方式。','我们从人在城市中的停留和移动入手，观察空间利用与公共服务之间的联系。']
const data=Array.from({length:36},(_,i)=>({
 id:i,title:titles[i%12]+['',' · 案例',' · 访谈'][Math.floor(i/12)],type:i%3,
 date:new Date(Date.UTC(2026,11,4-Math.floor(i/2))),read:i%5===3,star:i%7===2,
 points:Array.from({length:12},(_,j)=>Math.round((i*29)%220+60+j*(i%5+2)+Math.sin(i+j*1.1)*22+Math.cos(j*i+.2)*19))
}))
data.forEach(r=>{r.day=r.date.toISOString().slice(5,10).replace('-','.');r.views=r.points.reduce((a,b)=>a+b)})
const starIcon=svg('m12 3 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z')
const sortNames=['最新发布','最早发布','阅读最多','阅读最少']
let pair=null
let preset=0,layout=0,dark=matchMedia('(prefers-color-scheme:dark)').matches,compact=false
let page=0,order=0,kinds=new Set(),rows=[],picked=new Set(),undo=null,state=0,loading
let profile=null,scenario=null,items=defaults(null)
let prefs={name:'研究简报',drawer:true,mark:true,size:17,leading:1}
function defaults(i){return new Set([...checkItems.common,...(checkItems.profiles[i]||[])])}
const themeButtons=themes.map((t,i)=>{
 const b=btn('',()=>choose(i))
 b.innerHTML='<span class="num">'+num(i)+'</span><i class="swatch" style="--a:#'+t.light[0]+';--b:#'+t.dark[0]+'"></i>'+t.name+'<span class="tick"></span>'
 $('presets').append(b);return b
})
function appearance(){
 const root=document.documentElement,t=themes[preset],[accent,bg]=tones(t,dark,pair)
 root.classList.toggle('dark',dark)
 for(let [k,val] of Object.entries({accent:'#'+accent,bg:'#'+bg,r:t.r+'px',face:'var(--'+t.font+')'}))root.style.setProperty('--'+k,val)
 $('mode').innerHTML=dark?svg('M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1 M12 7a5 5 0 1 0 .01 0'):svg('M20 14a9 9 0 0 1-11-11 9 9 0 1 0 11 11Z')
 $('mode').setAttribute('aria-label',dark?'切换到浅色':'切换到深色')
 themeButtons.forEach((b,i)=>{b.setAttribute('aria-pressed',i===preset);b.lastChild.textContent=i===preset?'✓':''})
 $('pick').textContent=t.group+' · '+num(preset)+' '+t.name+' / '+num(layout)+' '+themes[layout].layout+(pair?' / '+pair[0]+' '+pair[1]:'')
 $('note').textContent=themes[layout].note+(dim.matches?' 系统已减少动态效果。':'')
}
function choose(i){
 preset=i
 if(!$('freeze').checked)layout=i
 appearance();controls();paint(true);reveal($('list'))
}
function controls(){
 select($('layout'),'设计布局',themes.map((t,i)=>num(i)+' '+t.layout),layout,i=>{
   layout=i;$('freeze').checked=true;appearance();controls();paint(true);reveal($('list'))
 },'布局 · '+themes[layout].layout)
 select($('motion'),'转场',motionNames,motion,i=>{motion=i;controls();reveal($('list'))})
 select($('rate'),'播放速度',['1×','0.5×','0.25×'],Math.log2(speed),i=>{speed=2**i;controls()})
 pace()
}
$('mode').onclick=()=>{dark=!dark;appearance()}
dim.addEventListener('change',appearance)
$('replay').onclick=()=>reveal($('list'))
$('narrow').onclick=()=>{const active=$('preview').classList.toggle('narrow');$('narrow').setAttribute('aria-pressed',active);slideState();reveal($('list'))}
$('settings').innerHTML=svg('M3 7h6m4 0h8M9 4v6M3 17h11m4 0h3m-7-3v6')+'阅读设置'
$('more').innerHTML=svg('M4 12h1m6 0h1m6 0h1')
const segments=[...$('seg').children]
segments.forEach((b,i)=>{b.onclick=()=>{const dir=i>=page?1:-1;page=i;refresh(dir)}})
let composing=false,last=''
function search(){const q=$('query').value;if(q===last||composing)return;last=q;resetRows();paint(true)}
$('query').addEventListener('compositionstart',()=>{composing=true})
$('query').addEventListener('compositionend',()=>{composing=false;search()})
$('query').oninput=e=>{if(!e.isComposing)search()}
function resetRows(){clearTimeout(loading);state=0;picked.clear()}
function refresh(dir=1){resetRows();paint(true);reveal($('list'),dir)}
function reset(){page=0;kinds.clear();$('query').value=last='';refresh()}
function toolbar(){
 segments.forEach((b,i)=>b.setAttribute('aria-pressed',page===i))
 select($('sort'),'排序',sortNames,order,i=>{order=i;refresh()})
 $('filter').innerHTML='主题'+(kinds.size?' · '+kinds.size:'')+down
 wire($('filter'),'dialog','筛选主题，已选 '+kinds.size+' 项',()=>openPop($('filter'),'dialog','主题筛选',el=>{
  const draft=new Set(kinds)
  labels.forEach((name,i)=>{
   const l=document.createElement('label');l.className='choice'
   l.innerHTML='<input type="checkbox">'+name
   const ch=l.firstChild;ch.checked=draft.has(i);ch.onchange=()=>ch.checked?draft.add(i):draft.delete(i)
   el.append(l)
  })
  const bar=document.createElement('div');bar.className='actions'
  bar.append(btn('取消',()=>closePop()),btn('应用',()=>{kinds=draft;closePop();refresh()},'primary'))
  el.append(bar)
 }))
 wire($('more'),'menu','更多操作',()=>openPop($('more'),'menu','更多操作',el=>{
  function action(label,fn,selected){
   const b=btn(label,fn)
   b.setAttribute('role',selected===undefined?'menuitem':'menuitemradio')
   if(selected!==undefined)b.setAttribute('aria-checked',selected)
   el.append(b);return b
  }
  function root(from){
    pop.back=null;el.replaceChildren()
    const a=action('列表密度　›',()=>sub(0)),b=action('模拟状态　›',()=>sub(1))
    a.dataset.sub=b.dataset.sub='yes'
    action('清除筛选',()=>{closePop();reset()})
    if(from!==undefined){place();el.children[from].focus();reveal(el,-1)}
  }
  function sub(n){
   el.replaceChildren();pop.back=()=>root(n)
   action('‹ 返回上级',pop.back)
   const set=n?['正常','加载示例','加载失败','空清单']:['舒展','紧凑']
   set.forEach((name,i)=>action(name,()=>{
      closePop()
      if(n)simulate(i)
      else {compact=!!i;$('list').classList.toggle('compact',compact);reveal($('list'))}
   },i===(n?state:Number(compact))))
   place();el.querySelector('[aria-checked=true]').focus();reveal(el)
  }
  root()
 }))
}
function simulate(i){
 resetRows();state=i;paint(true);reveal($('list'))
 if(i===1)loading=setTimeout(()=>{state=0;paint(true);reveal($('list'))},1100)
}
function spark(r){
 const low=Math.min(...r.points),span=Math.max(...r.points)-low||1
 const line=r.points.map((n,j)=>(4+j*10)+','+(30-26*(n-low)/span)).join(' ')
 return '<svg class="spark" aria-hidden="true" viewBox="0 0 118 34" preserveAspectRatio="none"><polygon fill="currentColor" opacity=".10" points="4,34 '+line+' 114,34"/><polyline points="'+line+'" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>'
}
const check=r=>'<input type="checkbox" '+(picked.has(r.id)?'checked ':'')+' data-check="'+r.id+'" aria-label="选择 '+r.title+'">'
const title=r=>'<button class="titleBtn '+(r.read?'read':'')+'" data-open="'+r.id+'" aria-label="'+r.title+(r.read?'，已读':'，未读')+'">'+r.title+'</button>'
const star=r=>'<button class="iconBtn star" data-star="'+r.id+'" aria-label="收藏 '+r.title+'" aria-pressed="'+r.star+'">'+starIcon+'</button>'
function table(){
 const heading=(n,t)=>'<th scope="col"'+(n===0?' class="colDay"':' class="right"')+(Math.floor(order/2)*2===n?' aria-sort="'+(order%2?'ascending':'descending')+'"':'')+'><button data-by="'+n+'">'+t+' '+(order===n?'↓':order===n+1?'↑':'↕')+'</button></th>'
 return '<table aria-label="研究简报"><thead><tr><th aria-label="选择"></th><th scope="col">标题</th><th class="colCate">主题</th>'+heading(0,'日期')+'<th class="colGraph">逐时阅读</th>'+heading(2,'阅读')+'<th aria-label="收藏"></th></tr></thead><tbody>'+
 rows.map(r=>'<tr><td>'+check(r)+'</td><td>'+title(r)+'</td><td class="colCate"><span class="badge">'+labels[r.type]+'</span></td><td class="colDay">'+r.day+'</td><td class="colGraph">'+spark(r)+'</td><td class="right">'+r.views.toLocaleString()+'</td><td>'+star(r)+'</td></tr>').join('')+'</tbody></table>'
}
function tile(r,rich=false,chart=false,index=''){
 return '<div class="tile">'+(chart?spark(r):'')+'<div class="row">'+check(r)+(index?'<span class="num">'+index+'</span>':'')+title(r)+star(r)+'</div>'+(rich?'<p>'+blurbs[r.type]+'</p>':'')+'<small>'+r.day+' · '+labels[r.type]+' · '+r.views.toLocaleString()+' 次阅读</small></div>'
}
function arrange(){
 const group=(list,cls='',rich=false,chart=false)=>'<div class="itemgroup '+cls+'">'+list.map((r,i)=>tile(r,rich,chart,cls==='index'?num(i):'')).join('')+'</div>'
 const by=(key,cls)=>'<div class="'+cls+'">'+[...new Set(rows.map(key))].map(k=>'<section><h3 class="timeMark">'+k+'</h3>'+group(rows.filter(r=>key(r)===k))+'</section>').join('')+'</div>'
 switch(layout){
  case 0:return table()
  case 1:return by(r=>r.day,'timeline')
  case 2:return '<div class="split">'+tile(rows[0],true,true)+group(rows.slice(1))+'</div>'
  case 3:return group(rows,'index')
  case 4:return group(rows,'tiles',true)
  case 5:return by(r=>labels[r.type],'board')
  case 6:{
    const week=r=>r.date.getTime()-((r.date.getUTCDay()+6)%7)*86400000
    return [...new Set(rows.map(week))].sort((a,b)=>order===1?a-b:b-a).map(start=>{
      const day=new Date(start).toISOString().slice(5,10)
      return '<h3 class="timeMark">'+day+' 当周</h3><div class="week-grid">'+Array.from('一二三四五六日',(v,i)=>{
        const rr=rows.filter(r=>r.date.getTime()===start+i*86400000)
        return '<section><small>周'+v+(rr.length?'':' · 无简报')+'</small>'+group(rr)+'</section>'
      }).join('')+'</div>'
    }).join('')
  }
  case 7:return group(rows,'feed',true)
  case 8:return '<div class="row"><button data-slide="-1">← 上一篇</button><button data-slide="1">下一篇 →</button><small id="railPos"></small></div>'+group(rows,'rail',true,true)
  case 9:return group(rows,'poster')
 }
}
function batch(){
 $('all').disabled=!rows.length
 $('all').checked=!!picked.size&&picked.size===rows.length
 $('all').indeterminate=picked.size>0&&picked.size<rows.length
 $('count').textContent=state?['','正在加载','载入失败','暂无简报'][state]:rows.length+' 篇'+(picked.size?' · 已选 '+picked.size:'')
 $('batch').hidden=!picked.size;$('undo').hidden=!undo
}
function paint(resetScroll=false){
 toolbar()
 const sc=$('scroll'),list=$('list'),offset=resetScroll?0:sc.scrollTop,x=resetScroll?0:list.querySelector('.rail')?.scrollLeft
 const word=last.trim().toLowerCase()
 rows=state?[]:data.filter(r=>(page===1?!r.read:page===2?r.star:true)&&(!kinds.size||kinds.has(r.type))&&(r.title+' '+labels[r.type]).toLowerCase().includes(word))
 rows.sort((a,b)=>(order%2?-1:1)*(order>1?b.views-a.views:a.id-b.id))
 picked=new Set(rows.filter(r=>picked.has(r.id)).map(r=>r.id))
 list.setAttribute('aria-busy',state===1)
 if(rows.length)list.innerHTML=arrange()
 else{
  list.innerHTML='<div class="empty"><p>'+['没有匹配的简报','正在载入简报…','暂时无法载入，当前筛选已保留','清单里还没有简报'][state]+'</p></div>'
  if(state!==1)list.firstChild.append(btn(['清除筛选','','重试','显示示例'][state],()=>{if(state)simulate(state===2?1:0);else reset();$('query').focus({preventScroll:true})},'soft'))
 }
 batch();sc.scrollTop=offset
 const rail=list.querySelector('.rail')
 if(rail){
  if(x)rail.scrollLeft=x
  rail.onscroll=slideState;slideState()
 }
}
function slideState(){
 const rail=document.querySelector('.rail')
 if(!rail)return
 const width=rail.firstElementChild.getBoundingClientRect().width+15
 const pos=Math.round(rail.scrollLeft/width)+1
 document.querySelector('[data-slide="-1"]').disabled=rail.scrollLeft<1
 document.querySelector('[data-slide="1"]').disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-1
 $('railPos').textContent=pos+' / '+rows.length
}
window.addEventListener('resize',slideState)
$('all').onchange=e=>{
 picked=new Set(e.target.checked?rows.map(r=>r.id):[])
 $('list').querySelectorAll('[data-check]').forEach(el=>el.checked=e.target.checked)
 batch()
}
$('batch').onclick=()=>{
 undo=rows.filter(r=>picked.has(r.id)).map(r=>[r,r.read])
 for(let [r] of undo)r.read=true
 picked.clear();paint();$('undo').focus({preventScroll:true});notify('已标记 '+undo.length+' 篇，可撤销')
}
$('undo').onclick=()=>{for(const [r,status] of undo)r.read=status;undo=null;paint();(rows.length?$('all'):$('query')).focus({preventScroll:true});notify('已撤销')}
$('scroll').onscroll=()=>{$('top').hidden=$('scroll').scrollTop<300}
$('top').onclick=()=>{$('scroll').focus({preventScroll:true});$('scroll').scrollTo({top:0,behavior:multiplier()?'smooth':'instant'})}
$('list').onchange=e=>{
 const id=Number(e.target.dataset.check)
 if(e.target.checked)picked.add(id);else picked.delete(id)
 batch()
}
const locate=(k,i)=>$('list').querySelector('[data-'+k+'="'+i+'"]')
function neighbor(index,kind){
 const nodes=[...$('list').querySelectorAll('[data-'+kind+']')],b=nodes[Math.min(index,nodes.length-1)]
 b?.scrollIntoView({block:'nearest',inline:'nearest'})
 return b||$('query')
}
$('list').onclick=e=>{
 const b=e.target.closest('button')
 if(!b)return
 const {open,star,by,slide}=b.dataset
 if(open!=null)detail(data[open],b)
 if(star!=null){
  const r=data[star];r.star=!r.star
  if(page===2){const i=[...$('list').querySelectorAll('[data-star]')].indexOf(b);paint();neighbor(i,'star').focus({preventScroll:true})}
  else b.setAttribute('aria-pressed',r.star)
  notify(r.star?'已加入收藏':'已移出收藏')
 }
 if(by!=null){order=order===Number(by)?order+1:Number(by);refresh();locate('by',by)?.focus({preventScroll:true})}
 if(slide){const rail=document.querySelector('.rail')
  rail.scrollBy({left:Number(slide)*(rail.firstChild.offsetWidth+15),behavior:multiplier()?'smooth':'instant'})}
}
function detail(r,trigger){
 const idx=[...$('list').querySelectorAll('[data-open]')].indexOf(trigger)
 const origin=r.id
 begin(r.title,prefs.drawer?'drawer':'full',trigger,(el,actions)=>{
  const sequence=[...$('list').querySelectorAll('[data-open]')].map(b=>data[b.dataset.open])
  const prev=btn('← 上一篇',()=>show(sequence[sequence.indexOf(r)-1],-1))
  const next=btn('下一篇 →',()=>show(sequence[sequence.indexOf(r)+1],1))
  const end=btn('返回列表',dismiss,'primary');actions.append(prev,next,end)
  function show(item,dir){
   r=item
   if(prefs.mark)r.read=true
   let ix=sequence.indexOf(r)
   prev.disabled=ix===0;next.disabled=ix===sequence.length-1
   $('dialogTitle').textContent=r.title
   el.style.setProperty('--size',prefs.size+'px');el.style.setProperty('--leading',[1.45,1.72,2][prefs.leading])
   el.innerHTML='<article class="reading"><div class="row"><span>'+labels[r.type]+'　'+r.day+'　'+r.views.toLocaleString()+' 次阅读</span>'+star(r)+'</div><h3>发布后 12 小时</h3>'+spark(r)+
    '<details><summary>逐小时阅读次数</summary><p>'+r.points.map((n,i)=>'第 '+(i+1)+' 小时　'+n+' 次').join('<br>')+'</p></details><p class="lead">'+blurbs[r.type]+'</p>'+
    '<h3>观察尺度</h3><p>这份简报把不同地点的记录放在同一时段比较。只看总量，很难区分是参与的人变多，还是同一批人来得更频繁。</p><h3>如何核对</h3><p>先核对记录时间，再检查样本是否来自同一地点。周末和工作日分开看，缺少记录的时段留空。</p><h3>继续追踪</h3><p>下一期将对照同一组样本，保留变化最明显的几个时间点，回到现场核实。</p><small>示例正文与阅读量均为模拟数据。</small></article>'
   const fav=el.querySelector('button')
   fav.onclick=()=>{r.star=!r.star;fav.setAttribute('aria-pressed',r.star)}
   el.scrollTop=0
   if(dir){$('dialogTitle').focus({preventScroll:true});reveal(el.firstChild,dir)}
  }
  show(r)
 },()=>{paint();return locate('open',origin)||neighbor(idx,'open')})
}
$('settings').onclick=()=>begin('阅读设置','', $('settings'),(el,actions)=>{
 el.innerHTML=`<form id="prefs" novalidate>
  <div><label class="legend" for="titleInput">清单名称</label><div class="field"><input autocomplete="off" id="titleInput" required aria-describedby="problem"></div><span id="problem" role="alert" class="msg"></span></div>
  <fieldset><legend>打开简报</legend><div class="pair">
   <label class="choice"><input name="where" type="radio" id="drawer">侧边抽屉</label>
   <label class="choice"><input name="where" type="radio" id="center">居中阅读</label>
  </div></fieldset>
  <label class="toggle"><input role="switch" type="checkbox" id="mark">打开后标为已读</label>
  <div><label class="legend" for="size">正文字号</label><div class="step">
   <button type="button" aria-label="减小字号" id="minus">−</button>
   <input type="range" id="size" min="14" max="24" step="1">
   <button type="button" aria-label="增大字号" id="plus">＋</button><output id="px" for="size"></output>
  </div></div>
  <div class="row"><b>正文行距</b><button id="leading" type="button" class="soft"></button></div>
  <div class="lead" id="sampleText">预览文字大小与行距。<br>在下一行继续阅读。</div>
 </form>`
 let space=prefs.leading
 const title=$('titleInput'),size=$('size')
 title.value=prefs.name;size.value=prefs.size
 $(prefs.drawer?'drawer':'center').checked=true;$('mark').checked=prefs.mark
 function update(){
  select($('leading'),'正文行距',['紧凑','标准','宽松'],space,i=>{space=i;update()})
  $('px').textContent=size.value+' px'
  size.setAttribute('aria-valuetext',size.value+' 像素')
  size.style.setProperty('--value',100*(size.value-size.min)/(size.max-size.min)+'%')
  $('sampleText').style.cssText='font-size:'+size.value+'px;line-height:'+ [1.45,1.72,2][space]
  $('minus').disabled=size.value===size.min;$('plus').disabled=size.value===size.max
 }
 size.oninput=update
 $('minus').onclick=()=>{size.stepDown();update()}
 $('plus').onclick=()=>{size.stepUp();update()}
 update()
 const save=btn('应用设置',null,'primary')
 save.type='submit';save.setAttribute('form','prefs')
 actions.append(btn('取消',dismiss),save)
 let writing=false
 title.addEventListener('compositionstart',()=>writing=true)
 title.addEventListener('compositionend',()=>{writing=false;if(title.getAttribute('aria-invalid')==='true')valid()})
 function valid(){
  const n=[...title.value.trim()].length,ok=n>0&&n<=14
  title.setAttribute('aria-invalid',!ok)
  $('problem').textContent=ok?'':'请输入 1 至 14 个字符，名称不能全为空格。'
  return ok
 }
 title.oninput=()=>{if(!writing&&title.getAttribute('aria-invalid')==='true')valid()}
 $('prefs').onsubmit=e=>{
  e.preventDefault();if(writing||closing)return
  if(!valid()){title.focus();return}
  prefs={name:title.value.trim(),drawer:$('drawer').checked,mark:$('mark').checked,size:Number(size.value),leading:space}
  $('name').textContent=prefs.name
  dismiss().then(()=>notify('已应用到本页，刷新后恢复默认'))
 }
})
function projectDialog(){
 let family=profile,option=scenario
 begin('按项目找方向','wide',$('projects'),(el,bar)=>{
  el.innerHTML='<p>先选类别和任务，再应用组合。只有应用的任务才会写入方案。背景是用于试控件的阅读器案例。</p><div class="families"></div><fieldset id="tasks"><legend>本轮任务</legend></fieldset><div class="lead" id="goal"></div>'
  const fam=el.querySelector('.families')
  function draw(){
   const p=projects[family]
   ;[...fam.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===family))
   $('tasks').innerHTML='<legend>本轮任务</legend>'
   $('tasks').hidden=!p
   function reset(){
    if(profile==null)return
    bar.append(btn('清除任务',()=>{
     profile=scenario=null;items=defaults(null)
     $('projects').textContent='项目指南';dismiss()
    },'soft'))
   }
   if(!p){$('goal').textContent='当前未指定任务，复制方案只含视觉设置与通用检查项。';bar.replaceChildren();return}
   p.cases.forEach(([name,task],i)=>{
     const label=document.createElement('label')
     label.className='choice';label.innerHTML='<input type="radio" name="task">'+name
     const radio=label.firstChild;radio.checked=i===option
     radio.onchange=()=>{option=i;goal()}
     $('tasks').append(label)
   })
   function goal(){
    bar.replaceChildren()
    if(option==null){$('goal').textContent='选择一项任务查看路径与推荐组合。';reset();return}
    $('goal').innerHTML='<p>'+p.cases[option][1]+'</p><p>'+p.guard+'</p><small>应用组合会切换布局。换类别或清除任务会重置检查项。</small>'
    p.sets.forEach((pair,i)=>bar.append(btn(pair+' '+themes[Number(pair)-1].name,()=>{
     if(family!==profile)items=defaults(family)
     profile=family;scenario=option;$('freeze').checked=false;choose(Number(pair)-1)
     $('projects').textContent=p.cases[option][0]+' · 指南'
     dismiss()
    },i===0?'primary':'soft')))
    reset()
   }
   goal()
  }
  projects.forEach((p,i)=>fam.append(btn(p.name,()=>{family=i;option=i===profile?scenario:null;draw();reveal($('tasks'))})))
  draw()
 })
}
function checklist(){
 const draft=new Set(items)
 const names=['全部分组',...new Set(ids.map(k=>checkItems.items[k][0]))]
 let g=0
 begin('元素与状态清单','wide',$('elements'),(el,bar)=>{
  el.innerHTML='<p>'+(projects[profile]?.cases[scenario][0]||'通用检查项')+' · 共 '+ids.length+' 项。勾选要检查的项目，应用后可复制方案。</p><div class="checktools"><label class="field"><span>搜索</span><input id="findCheck" type="search" placeholder="hover、焦点、表格…"></label><button class="soft" id="cat"></button></div><div class="checklist" id="checks"></div>'
  const out=document.createElement('output');out.className='checkedTotal';out.setAttribute('aria-live','polite')
  const update=()=>out.textContent='已选 '+draft.size+' 项'
  function draw(){
    const word=$('findCheck').value.trim().toLowerCase()
    select($('cat'),'清单分组',names,g,i=>{g=i;draw()})
    const list=$('checks');list.replaceChildren();el.scrollTop=0
    for(const id of ids){
      const [cat,title,states,result]=checkItems.items[id]
      if((g&&cat!==names[g])||!(id+' '+cat+title+states+result).toLowerCase().includes(word))continue
      const line=document.createElement('label')
      line.className='choice'
      line.innerHTML='<input type="checkbox"><span><b>'+id+'　'+title+'</b><small>'+states+'</small>'+result+'</span>'
      const input=line.firstChild;input.checked=draft.has(id)
      input.onchange=()=>{if(input.checked)draft.add(id);else draft.delete(id);update()}
      list.append(line)
    }
    if(!list.childElementCount)list.textContent='没有匹配项，请更换分组或关键词。'
    update()
  }
  $('findCheck').oninput=e=>{if(!e.isComposing)draw()}
  $('findCheck').addEventListener('compositionend',draw)
  bar.append(out,btn('恢复建议',()=>{draft.clear();defaults(profile).forEach(id=>draft.add(id));draw()}),
    btn('应用清单',()=>{items=draft;dismiss()},'primary'))
  draw()
 })
}
function plan(){
 const t=themes[preset],p=projects[profile],use=p?.cases[scenario],list=ids.filter(i=>items.has(i)).map(i=>i+' '+checkItems.items[i][1])
 return ['用 $visual-choice 根据本次产品、目标平台和核心任务做设计。只借用适用的视觉与交互方法，示例业务和数据不随方案迁移。',
 use?'我选的参考任务为 '+p.name+' / '+use[0]+'。'+use[1]+'。'+p.guard:'未指定参考任务，请按本次需求确定流程。',
 (pair?'参考配色 '+pair.join(' ')+'，界面强调色 #'+tones(t,dark,pair)[0]+'。':'')+'参考主题 '+num(preset)+' '+t.name+'（'+(dark?'深色':'浅色')+'），布局 '+num(layout)+' '+themes[layout].layout+'，动效 '+motionNames[motion]+'，密度 '+(compact?'紧凑':'舒展')+'。',
 '从下列候选项中检查本次路径实际涉及的部分　'+(list.join('、')||'项目中实际出现的控件')+'。',
 '保留已定部分。按项目内容做交互预览。默认先给 6 个首屏可截图评审的方向，等我选定或混搭后，保留原稿，沿该方向细化 5～6 版。同页试核心路径，定稿后再实现。轮数、数量和范围以本次要求为准。'].join('\n')
}
$('copy').onclick=async()=>{
 const value=plan()
 try{await navigator.clipboard.writeText(value);notify('已复制方案')}
 catch{begin('手动复制方案','',$('copy'),el=>{const t=document.createElement('textarea');t.value=value;t.readOnly=true;t.setAttribute('aria-label','方案');el.append(t)})
 $('content').querySelector('textarea').select()}
}
$('projects').onclick=projectDialog;$('elements').onclick=checklist
appearance();controls();paint()
if(location.hash==='#elements')checklist()
if(location.hash==='#projects')projectDialog()
// Cover colors are sources. UI semantic roles must stay legible after tint and hover.
function blend(x,y,k){
 return [0,2,4].map(i=>{
   const val=z=>parseInt(z.slice(i,i+2),16)
   return Math.round(val(x)*(1-k)+val(y)*k).toString(16).padStart(2,'0')
 }).join('')
}
function luminance(hex){
 return [0,2,4].reduce((total,i)=>{
   const n=parseInt(hex.slice(i,i+2),16)/255
   return total+(n<=.04045?n/12.92:((n+.055)/1.055)**2.4)*[.2126,.7152,.0722][i/2]
 },0)
}
function contrast(a,b){const v=(luminance(a)+.05)/(luminance(b)+.05);return Math.max(v,1/v)}
function tones(theme,night,colors){
 let [a,b]=night?theme.dark:theme.light
 if(colors){
   const ranks=colors.slice(2).sort((x,y)=>night?luminance(y)-luminance(x):luminance(x)-luminance(y))
   a=ranks[0];b=blend(night?'12161a':'ffffff',ranks[1],night?.075:.09)
 }
 const surface=night?blend(b,'ffffff',.06):'ffffff'
 const from=a
 for(let i=0;i<=30;i++){
   a=blend(from,night?'ffffff':'0e1214',i/30)
   if(Math.min(...[b,surface,night?'111821':'ffffff',blend(surface,a,.25)].map(t=>contrast(a,t)))>=4.65)break
 }
 return [a,b]
}
$('colors').onclick=()=>begin('封面配色','wide',$('colors'),(el,actions)=>{
 el.innerHTML='<p>100 组来自 <a href="../offline/posts/archive.html#2121935695094931781">卧云的配色文章</a>。色板保留原色。应用后自动调节强调色与底色，切换布局时保留配色。</p><div class="checktools"><label class="field"><span>搜索</span><input type="search" placeholder="编号、名称、色号"></label></div><div class="palette-grid"></div>'
 const input=el.querySelector('input'),grid=el.querySelector('.palette-grid')
 function apply(c){pair=c;appearance();dismiss()}
 function draw(){
  grid.replaceChildren();el.scrollTop=0
  covers.filter(c=>c.join(' ').toLowerCase().includes(input.value.trim().toLowerCase().replace('#',''))).forEach(c=>{
   const b=btn('',()=>apply(c))
   b.setAttribute('aria-pressed',String(pair===c))
   const chip=document.createElement('span'),name=document.createElement('span'),v=document.createElement('small')
   chip.className='swatch';chip.style.cssText='--a:#'+c[2]+';--b:#'+c[3]
   name.textContent=c[0]+' '+c[1];v.textContent='#'+c[2]+' · #'+c[3];name.append(v)
   b.append(chip,name);grid.append(b)
  })
  if(!grid.childElementCount)grid.textContent='没有匹配的配色。'
 }
 input.oninput=e=>{if(!e.isComposing)draw()};input.addEventListener('compositionend',draw)
 actions.append(btn('恢复主题原色',()=>apply(null),'soft'))
 draw()
})

if(location.hash==='#colors')$('colors').click()
