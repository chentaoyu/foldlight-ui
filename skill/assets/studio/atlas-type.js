// Numeric settings only. Custom titles and the notes control stay in memory.
const typeDemo=(()=>{
 const drafts={},chosenKey='vc-selected-type-v1'
 let saved,tab=0,dark=false,narrow=false,system=false,neutral=false
 try{saved=JSON.parse(localStorage.getItem(chosenKey))}catch{}
 const titleText=()=>$('#typeText').value.trim()||'视觉设计'
 function has(face,ch){
   const cp=ch.codePointAt(0),page=typeFaces[face].cmap[cp>>8]
   return page===true||!!(page&&(atob(page).charCodeAt((cp&255)>>3)&(1<<(cp&7))))
 }
 const absent=face=>[...new Set(Array.from(titleText()).filter(c=>!/[\s\u200d\ufe0f]/u.test(c)&&!has(face,c)))]
 const bodies=['Noto Sans SC','Noto Serif SC','霞鹜文楷']
 const numbers=['Mona Sans','JetBrains Mono']
 const defaults=r=>[...(r[7]+' '+r[8]).split(' ').map(Number),bodies.indexOf(r[5]),numbers.indexOf(r[6])]
 const sliders=r=>{
   const weights=typeFaces[r[4]].range
   return [
    ['标题字号',24,48,r[0]==='F10'?12:1,'px'],['标题字重',weights[0],weights.at(-1),50,''],
    ['标题字距',0,.15,.01,'em'],['正文字号',14,24,1,'px'],['正文行高',1.35,2.2,.05,'倍']
   ]
 }
 function stored(r){
   const v=saved?.id===r[0]?saved.v:null
   return Array.isArray(v)&&v.length===7&&Number.isInteger(v[5])&&bodies[v[5]]&&Number.isInteger(v[6])&&numbers[v[6]]&&sliders(r).every((s,i)=>Number.isFinite(v[i])&&v[i]>=s[1]&&v[i]<=s[2])?v:defaults(r)
 }
 function get(r){return drafts[r[0]]??=stored(r).slice()}
 const alias=name=>typeFaces[name].alias
 const stack=name=>alias(name)+', vc-sans, vc-kai, system-ui, sans-serif'
 function css(el,r,v){
   const vars={'title':stack(r[4]),'body':stack(bodies[v[5]]),'num':stack(numbers[v[6]]),'ui':stack('Noto Sans SC'),
      size:v[0]/16+'rem',weight:v[1],track:v[2]+'em',bodySize:v[3]/16+'rem',lead:v[4]}
   for(const [key,value] of Object.entries(vars))el.style.setProperty('--t-'+key,value)
 }
 function card(r){
   return '<span class="art typeArt f'+r[0].slice(1)+'" aria-hidden="true"><span class="fFamily">'+r[4]+
     '<span class="fWeight"></span></span><span class="fDemo"></span><span class="fSample">Aa'+
     '<span class="fNum">0123456789</span></span></span>'
 }
 function writeCard(tile){
   const r=list[tile.dataset.id],v=get(r),el=tile.querySelector('.typeArt')
   css(el,r,v)
   el.classList.toggle('neutral',neutral)
   el.querySelector('.fWeight').textContent=v[1]
   el.querySelector('.fDemo').textContent=titleText()
   el.classList.toggle('long',Array.from(titleText()).length>5)
   const missing=absent(r[4])
   const failed=Array.from(document.fonts).some(f=>f.family===alias(r[4])&&f.status==='error')
   tile.querySelector('.note').textContent=r[3]+(failed?' · 字体加载失败':missing.length?' · 含回退字':'')
 }
 const cards=()=>results.querySelectorAll('.grid.F .tile')
 function refresh(){
   const list=cards()
   $('#typeTools').hidden=!list.length
   list.forEach(writeCard)
 }
 function wire(){
   const field=$('#typeText')
   field.oninput=refresh
   $('#unify').onclick=e=>{
     neutral=!neutral;e.currentTarget.setAttribute('aria-pressed',neutral);refresh()
   }
   document.fonts.addEventListener('loadingerror',refresh)
 }
 const labels=['阅读','数据表','控件']
 const demo='<div class="typeSpread"><div class="typeLeft">'+
   '<div class="typeNav"><div class="typeTabs">'+labels.map((s,i)=>'<button data-tab="'+i+'">'+s+'</button>').join('')+
   '</div><button id="fDark">深色</button><button id="fNarrow">窄屏</button><button id="fSys">系统回退</button></div>'+
   '<article class="typeSheet"><small class="fCap">排版样文　/　模拟数据</small><h3 id="ft"></h3>'+
   '<div id="fRead"><small class="fMeta">界面样文　·　版本 <span class="fNum">2.08</span></small>'+
   '<p>文字如何适应不同的屏幕</p><p>同一段文字，从桌面 Web 移到手机 App，行宽和换行都会改变。对照 16 px 和 18 px 的字形与间距。数字、标点和英文缩写挨在一起时，仍应一眼读清。</p></div>'+
   '<div id="fTable" hidden><div tabindex="0" aria-label="数据表，可横向滚动"><table><thead><tr><th>项目</th><th>耗时 ms</th><th>变化</th></tr></thead><tbody>'+
   [['任务 A','3,108.11','+1.11%'],['任务 B','8,888.88','−0.88%'],['任务 C','615.00','0.00%']].map(([a,b,c])=>'<tr><th scope="row">'+a+'</th><td class="fNum">'+b+'</td><td class="fNum">'+c+'</td></tr>').join('')+
   '</tbody></table></div><p>代码　<code>0 / O　1 / I / l</code></p></div>'+
   '<div id="fUI" hidden><label>备注<input placeholder="输入一行中英文文字" maxlength="120"></label>'+
   '<button id="ftMore" aria-controls="ftSettings" aria-expanded="false">显示设置　⌄</button>'+
   '<section id="ftSettings" inert><div><label><input type="checkbox" checked id="ftShow"> 显示版本信息</label>'+
   '<label><input type="checkbox" id="ftUnderline"> 为标题加下划线</label></div></section></div></article>'+
   '<small id="fStatus" role="status"></small></div><section id="tune" aria-label="调整排版"></section></div>'
 function caption(id,v=stored(list[id])){
   const r=list[id],[hs,hw,tr,bs,lh,bi,ni]=v
   return '以 Web 字号为参考，原生 App 换用对应的平台文字样式并支持系统字号。字体参数为标题 '+r[4]+' '+hs+'px / 字重 '+hw+' / 行高 1.3 / 字距 '+tr+'em，正文 '+bodies[bi]+' '+bs+'px / 字重 400 / 行高 '+lh+' / 字距 0，控件 Noto Sans SC 16px，数字 '+numbers[ni]+' 16px 等宽，代码 JetBrains Mono。'
 }
 function dirty(id){return id[0]==='F'&&chosen.includes(id)&&String(get(list[id]))!==String(stored(list[id]))}
 function store(id){
   if(id[0]!=='F')return
   saved={id,v:get(list[id]).slice()}
   try{localStorage.setItem(chosenKey,JSON.stringify(saved))}catch{}
 }
 function mount(r){
   const id=r[0],v=get(r),panel=$('.typeSheet'),status=$('#fStatus'),settings=$('#tune')
   $('#ft').textContent=titleText()
   const toggle=(key,val)=>$(key).setAttribute('aria-pressed',val)
   function mode(){
     panel.classList.toggle('isDark',dark);toggle('#fDark',dark)
     panel.classList.toggle('narrow',narrow);toggle('#fNarrow',narrow)
     panel.classList.toggle('system',system);toggle('#fSys',system)
     const missing=absent(r[4]),names=[r[4],bodies[v[5]],numbers[v[6]],'Noto Sans SC','JetBrains Mono']
     const fonts=Array.from(document.fonts).filter(f=>names.some(s=>alias(s)===f.family))
     const failed=fonts.some(f=>f.status==='error')
     status.textContent=system?'正在模拟字库缺失，使用系统字体。':
      failed?'有字体加载失败，正在使用回退字。':
      missing.length?'标题字库缺少「'+missing.slice(0,10).join('')+'」'+(missing.length>10?'等字符':'')+'，已请求回退。':
      fonts.some(f=>f.status==='loading')?'正在载入本地字体…':r[9]
   }
   $('#fDark').onclick=()=>{dark=!dark;mode()}
   $('#fNarrow').onclick=()=>{narrow=!narrow;mode()}
   $('#fSys').onclick=()=>{system=!system;mode()}
   const pages=['#fRead','#fTable','#fUI']
   function showTab(value){
     tab=value
     pages.forEach((s,i)=>{$(s).hidden=i!==tab;toggle('[data-tab="'+i+'"]',i===tab)})
   }
   $('.typeTabs').onclick=e=>{
     if(!e.target.matches('[data-tab]'))return
     showTab(+e.target.dataset.tab)
     if(!reduced.matches)$(pages[tab]).animate([{opacity:.55},{opacity:1}],{duration:140})
   }
   $('#ftMore').onclick=e=>{
     const node=$('#ftSettings')
     node.inert=!node.inert;e.currentTarget.setAttribute('aria-expanded',!node.inert)
   }
   $('#ftShow').onchange=e=>$('.fMeta').hidden=!e.target.checked
   $('#ftUnderline').onchange=e=>$('#ft').style.textDecoration=e.target.checked?'underline':'none'
   const role=(s,index,fonts,labels)=>'<div role="group" aria-label="'+s+'字体"><small>'+s+'</small>'+labels.map((name,i)=>
      '<button data-role="'+index+'" data-index="'+i+'" title="'+fonts[i]+'" aria-label="'+s+' '+fonts[i]+'">'+name+'</button>').join('')+'</div>'
   settings.innerHTML='<div id="fRoles"><div><small>标题</small>'+r[4]+'</div><div><small>控件</small>Noto Sans SC</div>'+
     role('正文',5,bodies,['黑体','宋体','文楷'])+role('数字',6,numbers,['Mona Sans','JetBrains Mono'])+'</div>'+
     sliders(r).map(([s,m,M,step,u],i)=>'<label for="f'+i+'">'+s+'<output></output><input type="range" id="f'+i+'" min="'+m+'" max="'+M+'" step="'+step+'" '+(m===M?'disabled':'')+'></label>').join('')+
     '<button id="fReset">还原本组默认值</button>'
   function paint(){
    css(panel,r,v)
    settings.querySelectorAll('[data-role]').forEach(b=>b.setAttribute('aria-pressed',v[+b.dataset.role]===+b.dataset.index))
    sliders(r).forEach(([s,m,M,step,u],i)=>{
      const slider=$('#f'+i)
      slider.value=v[i];slider.previousElementSibling.textContent=v[i]+' '+u+(slider.disabled?' · 固定':'')
    })
    const tile=results.querySelector('[data-id="'+id+'"]')
    if(tile)writeCard(tile)
    apply.textContent=actionText(id)
    $('#result').textContent=dirty(id)?'调整尚未保存':''
   }
   function load(){
     mode()
     Promise.allSettled([...new Set([r[4],bodies[v[5]],numbers[v[6]],'JetBrains Mono','Noto Sans SC'])].map(f=>document.fonts.load('16px '+alias(f))))
       .then(()=>{if(panel.isConnected&&active===id)mode()})
   }
   settings.onclick=e=>{
     const b=e.target.closest('[data-role]')
     if(!b)return
     const idx=+b.dataset.role
     v[idx]=+b.dataset.index
     showTab(idx===5?0:1)
     system=false;paint();load()
     if(!reduced.matches)panel.animate([{opacity:.65},{opacity:1}],{duration:155})
   }
   settings.oninput=e=>{if(e.target.matches('[type=range]')){v[+e.target.id.slice(1)]=+e.target.value;paint()}}
   $('#fReset').onclick=()=>{v.splice(0,v.length,...defaults(r));paint();load()}
   const ids=Array.from(cards(),b=>b.dataset.id)
   $('#fMove').hidden=ids.length<2
   $('#fMove').onclick=e=>{
     if(!e.target.matches('button')||dlg.classList.contains('closing'))return
     active=ids[(ids.indexOf(active)+ids.length+Number(e.target.dataset.step))%ids.length]
     const old=Array.from(panel.querySelectorAll('input'),field=>[field.value,field.checked])
     const open=!$('#ftSettings').inert
     detail(list[active])
     $('.typeSheet').querySelectorAll('input').forEach((field,i)=>{
       field.value=old[i][0];field.checked=old[i][1];field.dispatchEvent(new Event('change'))
     })
     if(open)$('#ftMore').click()
     dlg.scrollTop=0
     if(!reduced.matches)$('article').animate([{opacity:.52},{opacity:1}],{duration:145})
   }
   showTab(tab);paint();load()
 }
 function snapshot(id){
   const r=list[id],v=get(r)
   const families=[...new Set([r[4],bodies[v[5]],numbers[v[6]],'Noto Sans SC','霞鹜文楷','JetBrains Mono'])]
   return {caption:caption(id,v),tab:labels[tab],dark,narrow,system,
     faces:families.map(face=>alias(face)+' = '+face+' ('+typeFaces[face].range.join('–')+')').join('，')}
 }
 return {style:(el,r)=>css(el,r,stored(r)),card,wire,refresh,demo,mount,caption,snapshot,dirty,store}
})()
