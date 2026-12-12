const charts=(()=>{
 const {data,profile,plots,labels,sample}=chartModel
 const caseDefaults={
   柱状:sample.bar,区间:sample.range,哑铃:'散点',子弹:'排名条',
   瀑布:sample.bar,日历热力:'热力',矩形树:'环形',桑基:'环形',
   箱线:sample.range,雷达:'散点',漏斗:'排名条',仪表:'排名条',旭日:'环形',
   平行坐标:'散点',树图:'环形',关系图:'散点',主题河流:'面积',
   象形柱:sample.bar,和弦:'环形',直方图:sample.bar
 }
 const recommended=r=>plots.includes(r[5])?r[5]:(caseDefaults[r[5]]||plots[0])
 const key=sample.market?'vc-chart-kind-01':'vc-chart-kind-general', first=k=>['折线','面积',sample.bar,sample.range].includes(k)?data[k][2].length-1:0
 let compare='',saved,carry=null,watch,context=false
 try{saved=JSON.parse(localStorage.getItem(key))}catch{}
 const initial=r=>chosen.includes(r[0])&&saved?.id===r[0]&&plots.includes(saved.k)?saved.k:recommended(r)
 const standard=Object.keys(sample.data)
 const more=plots.filter(kind=>!standard.includes(kind))
 function moreLabel(current){
   return more.includes(current)?'更多图形 · '+current:'更多图形'
 }
 function options(current,overview=false){
   const buttons=keys=>keys.map(kind=>'<button type="button" data-kind="'+kind+'" aria-pressed="'+(current===kind)+'">'+(kind||'推荐图形')+'</button>').join('')
   const regular=buttons(overview?['',...standard]:standard)
   if(!more.length)return regular
   const common=more.filter(kind=>!chartModel.isFamily(kind))
   const families=more.filter(chartModel.isFamily)
   return regular+'<details class="v-more"><summary>'+moreLabel(current)+'</summary>'+
     '<div class="v-more-options" role="group" aria-label="专题图形">'+buttons(common)+'</div>'+
     '<div class="v-more-options" role="group" aria-label="ECharts 图形">'+buttons(families)+'</div></details>'
 }
 function markOptions(control,current){
   for(const button of control.querySelectorAll('[data-kind]'))button.setAttribute('aria-pressed',button.dataset.kind===current)
   const summary=control.querySelector('.v-more summary')
   if(summary)summary.textContent=moreLabel(current)
 }
 function closeOptions(button){
   const menu=button.closest('.v-more')
   if(menu?.open){
     menu.open=false
     menu.querySelector('summary').focus({preventScroll:true})
   }
 }
 function css(el,c){
   typeDemo.style(el,list[c.F])
   for(const n of ['base','ink','A','B'])el.style.setProperty('--v-'+n,c[n])
   el.dataset.skin=c.i
   el.classList.toggle('v-dark',c.dark)
   el.dataset.material=c.M
 }
 function card(r){
   const k=compare||recommended(r),c=profile(r),[title,unit]=data[k]
   return '<span class="art v-cover v-theme"><span class="v-heading">'+title+'<small>'+unit+'</small></span>'+
     chartRender(k,c,330,131,true).svg+'</span>'
 }
 function refresh(){
   const tiles=results.querySelectorAll('.grid.V .tile')
   $('#vTools').hidden=!tiles.length
   for(const tile of tiles)css(tile.querySelector('.v-theme'),profile(list[tile.dataset.id]))
 }
 function wire(){
   if(sample.market){
     $('#vCase').href='atlas.html?view=V'
     $('#vCase').textContent='返回通用图表'
   }
   const el=$('#vTypes')
   el.innerHTML=options(compare,true)
   el.onclick=e=>{
     if(!e.target.matches('[data-kind]'))return
     compare=e.target.dataset.kind
     markOptions(el,compare)
     closeOptions(e.target)
     draw()
   }
 }
 function dispose(){
   watch?.disconnect()
   $('#vFull').hidden=true
   $('#vMove').hidden=true
 }
 function caption(id){
   const r=list[id],p=profile(r,true)
   const kind=sample.market&&saved?.id!==id?r[5]:initial(r)
   const pattern=chartModel.patternInfo(kind)
   return '项目需要且数据适用时，图表用'+kind+'，风格为'+r[2]+'。'+r[3]+'。字体用 '+p.F+'，画布按 '+p.T+'，背景 '+p.base+'，文字 '+p.ink+'，分类色 '+p.A+' 与 '+p.B+'。项目状态色优先。沿用所选页面与控件，提示框、图例、明细表同主题。用项目数据保留单位、零线和缺口，支持键盘和触控取值。'+(pattern?.instructions||'')
 }
 function mount(r){
   dispose()
   const id=r[0],carryOver=carry
   let k=carry?.k||compare||initial(r),idx=carry?.idx??first(k),legend=carry?.legend??[true,true]
   let follow=carry?.follow??chosen.includes(id),table=carry?.table??false,pin=carry?.pin??false
   let chart,width,last=idx,dragStart,dragged
   carry=null
   const selected=()=>chosen.some(x=>'SFTM'.includes(x[0]))
   const all=r[4].split(' ')
   const names=()=>all.map(x=>'<span><b>'+x+'</b> '+list[x][2]+'</span>').join('')
   const exampleSource=r[6].includes('/')
   const local=exampleSource?r[6]:['vintage','tech-blue','dark','infographic','forest','macarons','dark-bold'].includes(r[6])?
     'echarts/theme/'+r[6]+'.js.txt':'vega-themes/src/theme-'+r[6]+'.ts.txt'
   body.innerHTML='<nav class="vTypes" aria-label="切换图形">'+options(k)+'<button id="vContext" aria-pressed="false">页面预览</button></nav>'+
     '<section class="v-board v-theme" aria-label="图表预览"><header id="vArticle" hidden>'+
        sample.page+
        '</header><div class="v-heading"><h3></h3>'+
     '<button id="vTab" aria-pressed="false">明细表</button></div>'+
     '<div class="v-sub"><span></span><div id="vLegend">'+sample.series.map((s,i)=>
       '<button data-series="'+i+'">'+s+'</button>').join('')+'</div></div>'+
     '<div class="v-body"><div id="vPlot" tabindex="0" role="slider" aria-valuemin="1"></div><div id="vTip" aria-hidden="true" hidden></div>'+
     '<div id="vTable" tabindex="0" role="region" aria-label="明细数据，可滚动" hidden></div></div>'+
     '<div class="v-read"><div id="vVal"></div><button id="vPin">固定</button></div>'+
     '<p id="vNote"></p></section>'+
     '<div class="v-options"><button id="vFollow">沿用我的搭配</button><small id="vUsing"></small></div>'+
     '<div class="v-mix"><small>推荐整套</small>'+names()+'</div><p>'+r[7]+'</p>'+
     '<p class="v-foot">移入读数，点击固定，再点解锁。键盘用方向键和 Home、End 查数，空格固定。仅选图表会沿用你的字体和配色。整套替换页面风格、字体、配色、材质和图表并加入推荐动效。'+
     '<a href="../chart-sources/'+local+'" target="_blank" rel="noopener">'+(exampleSource?'图形源码':'主题源码')+' ↗</a> · <a href="../../references/'+sample.docs+'" target="_blank" rel="noopener">数据口径 ↗</a></p>'
   const board=$('.v-board'),stage=$('#vPlot'),tip=$('#vTip'),dataTable=$('#vTable')
   function style(){return profile(r,follow)}
   function label(){
     const has=chosen.includes(id)
     apply.textContent=!has?'仅选图表':initial(r)!==k?'保存图形':'移除图表'
   }
   const pressed=(el,v)=>el.setAttribute('aria-pressed',v)
   function read(j){
     if(j===-1){
       tip.hidden=true
       stage.querySelector('.v-focus')?.replaceChildren()
       $('#vVal').textContent=sample.gap+' · 无样本'
       return
     }
     idx=j
     const cell=labels(k,j,legend),html='<strong>'+cell.key+'</strong>'+cell.vals.map(x=>'<span class="v-num">'+x+'</span>').join('')
     $('#vVal').innerHTML=tip.innerHTML=html
     stage.setAttribute('aria-valuetext',cell.key+'，'+cell.vals.join('，'))
     stage.setAttribute('aria-valuenow',j+1)
     if(stage.querySelector('.v-focus'))stage.querySelector('.v-focus').innerHTML=chart.focus(j)
     $('#vPin').textContent=pin?'解锁':'固定'
     pressed($('#vPin'),pin)
   }
   function size(animate=false){
     if(!stage.isConnected||table||!stage.clientWidth)return
     width=stage.clientWidth
     chart=chartRender(k,style(),width,stage.clientHeight,false,legend)
     stage.innerHTML=chart.svg
     read(idx)
     if(animate&&!reduced.matches){
       const reveal=['折线','面积'].includes(k)&&all.includes('A23')
       const frames=reveal?[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}]:[{opacity:.35},{opacity:1}]
       stage.querySelector('.v-marks').animate(frames,{duration:reveal?360:165,easing:'ease-out'})
     }
   }
   function paint(animate=true){
     const c=style(),[name,unit,series,columns,,desc]=data[k]
     const tableCols=columns.map((h,i)=>'<th scope="col">'+h+(k==='蜡烛'&&i?' · 点':'')+'</th>').join('')
     label();css(board,c);board.dataset.plot=k
     const s=follow?chosen.find(x=>x.startsWith('S'))||c.S:c.S
     board.dataset.page=s
     $('#vArticle').hidden=!context
     pressed($('#vContext'),context)
     $('#vContext').textContent=context?'只看图表':'页面预览'
     board.classList.toggle('inArticle',context)
     markOptions(body.querySelector('.vTypes'),k)
     $('#vFollow').disabled=!selected()
     pressed($('#vFollow'),follow&&selected())
     $('#vUsing').textContent=s+' · '+c.F+' · '+c.T+' · '+c.M+(selected()?'':'　未选页面、字体、配色或材质')
     $('.v-heading h3').textContent=name
     $('.v-sub>span').textContent=(context?'单位　':sample.badge+'　/　')+unit+(k==='散点'?'　横轴'+sample.scatter[0]+'，纵轴'+sample.scatter[1]:'')
     $('#vNote').textContent=desc
     $('#vLegend').hidden=k!=='折线'||table
     if(k==='折线')$('#vLegend').querySelectorAll('button').forEach((b,i)=>{
       pressed(b,legend[i]);b.setAttribute('aria-disabled',legend[i]&&!legend[1-i])
     })
     stage.setAttribute('aria-label',name+' · '+unit+'，方向键选择数据，空格固定')
     stage.setAttribute('aria-valuemax',series.length)
     pressed($('#vTab'),table)
     $('#vTab').textContent=table?'回图表':'明细表'
     dataTable.hidden=!table;stage.hidden=table;$('.v-read').hidden=table;tip.hidden=true
     if(table){
       dataTable.innerHTML='<table aria-label="'+name+'全部数据"><thead><tr>'+tableCols+'</tr></thead><tbody>'+
         series.map((r,j)=>'<tr'+(j===idx?' class="picked"':'')+'>'+labels(k,j).cells.map((v,i)=>i?'<td>'+v+'</td>':'<th scope="row">'+v+'</th>').join('')+'</tr>').join('')+'</tbody></table>'
       dataTable.scrollTop=dataTable.querySelector('.picked').offsetTop-dataTable.offsetTop-dataTable.clientHeight*.48
     }else size(animate)
   }
   function save(bundle){
     if(bundle){
       chosen=Array.from(new Set([...chosen.filter(x=>!'SFTMV'.includes(x[0])),...all,id]))
       follow=false
     }else{
       chosen=chosen.filter(x=>x[0]!=='V').concat(id)
       follow=selected()
     }
     saved={id,k}
     try{localStorage.setItem(key,JSON.stringify(saved))}catch{}
     sync();paint(false)
     $('#result').textContent=bundle?'已选整套':'已选 '+id+' · '+k
   }
   apply.onclick=()=>{
     if(chosen.includes(id)&&initial(r)===k){
       chosen=chosen.filter(v=>v!==id)
       sync();label();$('#result').textContent='已移除 '+id
     }else save(false)
   }
   $('#vFull').hidden=false
   $('#vFull').onclick=()=>save(true)
   $('.vTypes').onclick=e=>{
     if(!e.target.matches('[data-kind]'))return
     k=e.target.dataset.kind;idx=last=first(k);pin=false
     closeOptions(e.target)
     paint()
   }
   const ids=Array.from(results.querySelectorAll('.grid.V [data-id]'),b=>b.dataset.id)
   $('#vMove').hidden=ids.length<2
   $('#vMove').onclick=e=>{
     if(!e.target.matches('button')||dlg.classList.contains('closing'))return
     active=ids[(ids.indexOf(id)+ids.length+Number(e.target.dataset.step))%ids.length]
     carry={k,idx,legend,follow,table,pin}
     $('#result').textContent=''
     detail(list[active])
     dlg.scrollTop=0
     e.target.focus({preventScroll:true})
   }
   $('#vContext').onclick=()=>{
     context=!context;paint(false)
     if(!reduced.matches)board.animate([{opacity:.55},{opacity:1}],{duration:185})
   }
   $('#vTab').onclick=()=>{table=!table;paint()}
   $('#vFollow').onclick=()=>{follow=!follow;paint()}
   $('#vLegend').onclick=e=>{
     const j=Number(e.target.dataset.series)
     if(!Number.isInteger(j)||!legend[1-j])return
     legend[j]=!legend[j];paint()
   }
   function locate(e){
     const b=stage.getBoundingClientRect(),s=b.width/width
     const x=(e.clientX-b.left)/s,y=(e.clientY-b.top)/s,j=chart.pick(x,y)
     read(j)
     if(e.pointerType==='mouse'&&width>440&&j!==-1){
       tip.hidden=false
       tip.style.left=(x>width/2?Math.max(0,x-tip.offsetWidth-16):Math.min(width-tip.offsetWidth,x+16))+'px'
       tip.style.top=Math.min(stage.clientHeight-tip.offsetHeight,Math.max(0,y-tip.offsetHeight/2))+'px'
     }
     return j
   }
   stage.onpointermove=e=>{
     if(dragStart!=null&&Math.abs(e.clientX-dragStart)>6)dragged=true
     if(!pin&&chart)locate(e)
   }
   stage.onpointerdown=e=>{dragStart=e.clientX;dragged=false}
   stage.onpointerup=e=>{dragStart=null;if(e.pointerType!=='mouse'&&dragged&&!pin)last=idx}
   stage.onpointerleave=stage.onpointercancel=()=>{dragStart=null;tip.hidden=true;if(!pin)read(last)}
   function toggle(){pin=!pin;last=idx;tip.hidden=true;read(idx)}
   stage.onclick=e=>{if(chart&&!dragged&&(pin||locate(e)!==-1))toggle()}
   stage.onkeydown=e=>{
     const horizontal=k==='热力'&&width>555?4:1
     const vertical=k==='日历热力'?7:k==='热力'&&width<=555?4:1
     const end=data[k][2].length-1
     const j={Home:0,End:end,ArrowLeft:idx-horizontal,ArrowRight:idx+horizontal,ArrowUp:idx-vertical,ArrowDown:idx+vertical,PageUp:idx-10,PageDown:idx+10}[e.key]
     if(e.key===' '||e.key==='Enter'){e.preventDefault();toggle();return}
     if(j==null)return
     e.preventDefault();tip.hidden=true;last=Math.min(end,Math.max(0,j));read(last)
   }
   $('#vPin').onclick=toggle
   watch=new ResizeObserver(()=>{if(stage.clientWidth!==width)size(false)})
   watch.observe(stage)
   paint(!!carryOver)
 }
 return {card,wire,refresh,mount,dispose,caption}
})()
