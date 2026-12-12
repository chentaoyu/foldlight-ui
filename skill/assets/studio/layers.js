// Classic scripts also work from file://. Keep portals inside the active dialog.
const $=id=>document.getElementById(id)
const btn=(name,fn,cls='')=>{
 const b=document.createElement('button')
 b.type='button';b.textContent=name;b.className=cls;b.onclick=fn;return b
}
const svg=(path,cls='')=>'<svg aria-hidden="true" viewBox="0 0 24 24" class="icon '+cls+'" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>'
const down=svg('M6 9l6 6 6-6','down')
const closeIcon=svg('M5 5l14 14M19 5 5 19')
const dim=matchMedia('(prefers-reduced-motion: reduce)')
const motionNames=['柔和展开','淡入淡出','方向滑动','静态']
let motion=0, speed=1
function multiplier(){return dim.matches||motion===3?0:speed}
const running=new Map()
function animate(node,move,exit=false,ms=200){
 const old=running.get(node)
 const from=old?{opacity:getComputedStyle(node).opacity,transform:getComputedStyle(node).transform}:null
 old?.cancel()
 if(!multiplier()||!node.animate)return Promise.resolve()
 const rest={opacity:1,transform:'none'}
 const away={opacity:0,transform:motion===1?'none':move}
 const animation=node.animate([from||(exit?rest:away),exit?away:rest],{
  duration:ms*multiplier()*(exit?.76:1),easing:exit?'ease-in':'cubic-bezier(.16,.8,.25,1)',fill:'both'
 })
 running.set(node,animation)
 return animation.finished.catch(()=>{}).finally(()=>{
  if(running.get(node)===animation){animation.cancel();running.delete(node)}
 })
}
function pace(){
 document.documentElement.style.setProperty('--speed',multiplier())
 if(!multiplier())for(const a of running.values())a.finish()
 $('replay').disabled=!multiplier()
}
dim.addEventListener('change',pace)
const dialog=document.querySelector('dialog'),box=dialog.querySelector('.box'),shade=dialog.querySelector('.shade')
let pop=null,epoch=0,closing=false,owner=null,onLeave=null,priorOverflow
const reveal=(el,dir=1)=>animate(el,motion===2?'translateX('+dir*19+'px)':'translateY(6px)',false,200)
function closePop(restore=true){
 if(!pop)return
 const {anchor,node,transform}=pop
 pop=null;node.inert=true
 anchor.setAttribute('aria-expanded','false');anchor.removeAttribute('aria-controls')
 if(restore&&anchor.isConnected)anchor.focus({preventScroll:true})
 animate(node,transform,true,135).then(()=>node.remove())
}
function place(){
 if(!pop)return
 const {anchor,node}=pop,rect=anchor.getBoundingClientRect(),v=window.visualViewport
 let x=v?.offsetLeft||0,y=v?.offsetTop||0
 let w=Math.min(v?.width||innerWidth,document.documentElement.clientWidth),h=v?.height||innerHeight
 const phone=anchor.closest('#preview.narrow') || (dialog.open&&dialog.classList.contains('phone')&&box.contains(anchor)?box:null)
 if(phone&&innerWidth>560){
  const region=phone.getBoundingClientRect(),max=x+w
  x=Math.max(x,region.left)
  w=Math.max(120,Math.min(max,region.right)-x)
 }
 const ob=anchor.closest('.inside')?.getBoundingClientRect()
 if(rect.bottom<Math.max(y,ob?.top||0)||rect.top>Math.min(y+h,ob?.bottom||Infinity)){
  closePop(false);return
 }
 node.style.maxWidth=Math.max(100,w-16)+'px'
 let below=h+y-rect.bottom-14,above=rect.top-y-14
 const flip=below<Math.min(node.scrollHeight,310)&&above>below
 node.style.maxHeight=Math.max(54,Math.min(h-16,380,flip?above:below))+'px'
 node.style.left=Math.max(x+8,Math.min(rect.left,x+w-node.offsetWidth-8))+'px'
 const top=flip?rect.top-6-node.offsetHeight:rect.bottom+6
 node.style.top=Math.max(y+8,Math.min(top,y+h-node.offsetHeight-8))+'px'
 node.style.transformOrigin=(flip?'bottom':'top')+' left'
 pop.transform='translateY('+(flip?5:-5)+'px)'+(motion===0?' scale(.98)':'')
}
let seq=0
function openPop(anchor,role,label,render){
 if(pop?.anchor===anchor){closePop();return}
 closePop(false)
 const node=document.createElement('div')
 node.id='floating'+(++seq);node.className='pop';node.setAttribute('role',role);node.setAttribute('aria-label',label)
 anchor.setAttribute('aria-expanded','true');anchor.setAttribute('aria-controls',node.id)
 ;(anchor.closest('dialog')||document.body).append(node)
 pop={node,anchor}
 render(node)
 place()
 if(!pop)return
 animate(node,pop.transform,false,166)
 const initial=node.querySelector('[aria-selected=true],[aria-checked=true]')||node.querySelector('button,input')
 initial?.focus({preventScroll:true})
 if(initial)node.scrollTop=Math.max(0,initial.offsetTop-node.clientHeight/2)
}
function wire(anchor,role,label,open){
 anchor.setAttribute('aria-haspopup',role)
 anchor.setAttribute('aria-expanded',String(pop?.anchor===anchor))
 if(label)anchor.setAttribute('aria-label',label)
 anchor.onclick=open
 anchor.onkeydown=e=>{
  if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();open()}
 }
}
function select(anchor,label,names,active,choose,display=names[active]){
 anchor.textContent=display;anchor.insertAdjacentHTML('beforeend',down)
 wire(anchor,'listbox',label+'，'+names[active],()=>openPop(anchor,'listbox',label,node=>{
  names.forEach((n,i)=>{
   const b=btn(n,()=>{closePop();choose(i)})
   b.setAttribute('role','option');b.setAttribute('aria-selected',String(i===active))
   node.append(b)
  })
 }))
}
function tabbables(area){
 const controls=[...area.querySelectorAll('a[href],button,input,textarea,[tabindex],summary')]
 return controls.filter(e=>e.tabIndex>=0&&!e.disabled&&!e.closest('[inert]')&&e.getClientRects().length&&
  !(e.type==='radio'&&!e.checked&&controls.some(b=>b.name===e.name&&b.checked)))
}
document.addEventListener('pointerdown',e=>{
 if(pop&&!pop.node.contains(e.target)&&!pop.anchor.contains(e.target)){
  // Dismissing a child must not also dismiss its parent via the shade.
  if(e.target===shade)e.target.dataset.keep='1'
  closePop(false)
 }else if(e.target===shade)delete shade.dataset.keep
},true)
document.addEventListener('focusin',e=>{if(pop&&!pop.node.contains(e.target)&&e.target!==pop.anchor)closePop(false)})
document.addEventListener('keydown',e=>{
 if(e.isComposing)return
 if(pop){
  const {node,anchor}=pop,items=tabbables(node),i=items.indexOf(document.activeElement),role=node.getAttribute('role')
  if(e.key==='Escape'||(e.key==='ArrowLeft'&&pop.back)){
    e.preventDefault();e.stopPropagation()
    if(pop.back)pop.back();else closePop()
    return
  }
  if(e.key==='Tab'&&(role!=='dialog'||(e.shiftKey?i===0:i===items.length-1))){
    closePop()
    if(role==='dialog'&&e.shiftKey){e.preventDefault();return}
  }else if(role!=='dialog'&&items.length){
    let j=({ArrowDown:(i+1)%items.length,ArrowUp:(i+items.length-1)%items.length,Home:0,End:items.length-1})[e.key]
    if(e.key==='ArrowRight'&&items[i]?.dataset.sub){e.preventDefault();items[i].click();return}
    if(j===undefined&&e.key.length===1&&e.key!==' '&&!e.ctrlKey&&!e.metaKey){
     pop.keys=(performance.now()-(pop.at||0)<700?pop.keys||'':'')+e.key;pop.at=performance.now()
     j=items.findIndex(el=>el.textContent.startsWith(pop.keys))
    }
    if(j>=0){e.preventDefault();items[j].focus();return}
  }
 }
 if(e.key==='Tab'&&dialog.open&&!pop){
  const items=tabbables(box),i=items.indexOf(document.activeElement)
  if(items.length&&(e.shiftKey?i<=0:i===items.length-1)){e.preventDefault();items[e.shiftKey?items.length-1:0].focus()}
 }
},true)
function overlayOffset(){
 if(dialog.classList.contains('phone')||matchMedia('(max-width:560px)').matches)return 'translateY(44px)'
 if(dialog.classList.contains('drawer')||motion===2)return 'translateX(44px)'
 return 'translateY(10px) scale(.975)'
}
function begin(title,cls,trigger,body,done=null){
 closePop(false);closing=false;epoch++
 if(!dialog.open){
  priorOverflow=document.documentElement.style.overflow
  document.documentElement.style.overflow='hidden'
 }
 box.inert=false;owner=trigger;onLeave=done
 dialog.className=cls
 dialog.classList.toggle('phone',!!trigger.closest('#preview.narrow'))
 $('dialogTitle').textContent=title
 $('actions').replaceChildren();$('content').replaceChildren()
 body($('content'),$('actions'))
 if(!dialog.open)dialog.showModal()
 viewport();$('content').scrollTop=0;$('dialogTitle').focus({preventScroll:true})
 animate(shade,'none',false,220)
 animate(box,overlayOffset(),false,240).then(place)
}
async function dismiss(){
 if(!dialog.open||closing)return
 const generation=epoch
 closing=true;closePop(false);box.inert=true
 await Promise.all([animate(box,overlayOffset(),true,215),animate(shade,'none',true,215)])
 if(generation!==epoch)return
 dialog.close();closing=false;box.inert=false;document.documentElement.style.overflow=priorOverflow
 const cb=onLeave,target=owner;onLeave=null
 const replacement=cb?.()
 ;(replacement||target)?.focus({preventScroll:true})
}
$('close').innerHTML=closeIcon
$('close').onclick=dismiss
shade.onclick=()=>{if(!shade.dataset.keep)dismiss();delete shade.dataset.keep}
dialog.addEventListener('cancel',e=>{e.preventDefault();if(pop){if(pop.back)pop.back();else closePop()}else dismiss()})
function viewport(){
 if(dialog.open&&window.visualViewport){
  if(dialog.classList.contains('phone')){
    const column=$('preview').getBoundingClientRect()
    dialog.style.setProperty('--slot-left', column.left+'px')
    dialog.style.setProperty('--slot-width', column.width+'px')
  }
  dialog.style.height=visualViewport.height+'px'
  dialog.style.top=visualViewport.offsetTop+'px'
 }
 place()
}
window.addEventListener('resize',viewport)
window.visualViewport?.addEventListener('resize',viewport)
window.visualViewport?.addEventListener('scroll',viewport)
window.addEventListener('scroll',e=>{if(pop&&!pop.node.contains(e.target))place()},true)
let toastJob=0
function notify(t){
 const box=$('toast'),id=++toastJob
 box.textContent=t;animate(box,'translateY(8px)')
 setTimeout(async()=>{if(toastJob!==id)return;await animate(box,'translateY(8px)',true,180);if(id===toastJob)box.textContent=''},2700)
}
