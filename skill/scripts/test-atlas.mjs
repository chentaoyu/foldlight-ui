// Use installed Playwright and Chrome. The catalog and study files stay offline.
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import assert from 'node:assert/strict'
const modulePath=process.env.PLAYWRIGHT_MODULE
const {chromium}=await (modulePath?import(pathToFileURL(resolve(modulePath)).href):import('playwright').catch(()=>import('playwright-core')))
const b=await chromium.launch({channel:'chrome'})
const c=await b.newContext({offline:true,viewport:{width:1280,height:880}})
const errors=[]
c.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())})
const p=await c.newPage()
p.on('pageerror',e=>errors.push(String(e)))
p.on('console',m=>{if(['error','warning'].includes(m.type()))errors.push(m.text())})
p.setDefaultTimeout(4500)
const l=s=>p.locator(s),click=s=>l(s).click(),cat=k=>click('[data-k='+k+']')
const tile=id=>'[data-id="'+id+'"]'
async function esc(id){
 await p.keyboard.press('Escape')
 await l('dialog').waitFor({state:'hidden'})
 if(id)assert(await l(tile(id)).evaluate(x=>x===document.activeElement))
}
const fit=async()=>assert(await p.evaluate(()=>[document.documentElement,...document.querySelectorAll('dialog[open],dialog[open] .content')].every(e=>e.scrollWidth<=e.clientWidth+1)))
const at=v=>p.waitForFunction(v=>document.getElementById('progress').value==v,v)
try{
 const entry=new URL('../assets/studio/atlas.html',import.meta.url)
 await p.goto(entry.href)
 assert((await p.title()).includes('视觉选型'))
 for (const [word,id] of [['简约风','S02'],['像素','S16'],['暗黑','T08'],['科技风','S12'],['毛玻璃','M01'],['液态玻璃','C5.1'],['粒子','P01'],['图表','V01'],['字体','F03'],['宋体','F01'],['粒子特效','P07'],['金属','M07'],['弹窗','A11'],['页面进入','A25'],['页面跳转','A26'],['loading','A30'],['spinner','A27'],['skeleton','A29'],['骨架加载','A36'],['shimmer','A35'],['codrops','A38']]){
   await l('#q').fill(word)
   assert(await l(tile(id)).isVisible(),word)
 }
 await l('#q').fill('zzzzzz')
 assert.equal(await l('.tile').count(),0)
 await cat('R')
 await click(tile('R07'))
 await click('#apply')
 await click('#apply')
 assert.match(await l('#brief').inputValue(),/M02 液态玻璃/)
 await click('[data-del="M02"]')
 assert(!(await l('#brief').inputValue()).includes('M02'))
 await click('#apply')
 await p.waitForFunction(()=>/复制/.test(document.getElementById('result').textContent))
 await esc('R07')
 await cat('M')
 // A keyboard-only test misses pointerdown cancellation on the modal.
 await click(tile('M05'))
 const angle = l('#angle')
 await angle.hover()
 const track = await angle.boundingBox()
 await p.mouse.down()
 await p.mouse.move(track.x + track.width * .9, track.y + track.height / 2, {steps:8})
 await p.mouse.up()
 const selectedAngle = await angle.inputValue()
 assert(Number(selectedAngle)>80)
 assert.equal(await l('#angleValue').innerText(),(selectedAngle-50)/2+'°')
 await click('#itemMove [data-step="1"]')
 assert.equal(await angle.inputValue(),selectedAngle)
 await click('#resetAngle')
 assert.equal(await angle.inputValue(),'50')
 await esc('M05')
 await click(tile('M07'))
 const sel=l('.content .finish'),pos=await sel.evaluate(s=>getComputedStyle(s).backgroundPosition)
 await l('#angle').press('End')
 assert.notEqual(await sel.evaluate(s=>getComputedStyle(s).backgroundPosition),pos)
 await click('#apply')
 await esc('M07')
 await p.reload()
 await click('#picks')
 assert.match(await l('#brief').inputValue(),/M07/)
 await esc()
 await cat('A')
 for(const [group,ids] of [
   ['首屏开场',['A31','A32','A33']],
   ['骨架加载',['A34','A35','A36']],
   ['转场特效',['A37','A38','A39']]
 ]){
   await click('[data-group="'+group+'"]')
   assert.deepEqual(await l('.tile').evaluateAll(cards=>cards.map(card=>card.dataset.id)),ids)
 }
 await click(tile('A39'))
 await at(100)
 const ripple=await l('#motionStage').boundingBox()
 await l('#motionStage').click({position:{x:ripple.width*.21,y:ripple.height*.74}})
 await at(0)
 assert(Math.abs(Number(await l('#rippleX').inputValue())-76)<=2)
 assert(Math.abs(Number(await l('#rippleY').inputValue())-142)<=2)
 assert.equal(await p.getByRole('link',{name:'GitHub',exact:true}).getAttribute('href'),'https://github.com/m1ckc3s/ripple')
 await p.waitForFunction(()=>document.getElementById('play').textContent==='播放')
 await l('#motionStage').press('Enter');await at(100)
 assert.equal(await l('#rippleX').inputValue(),'140')
 await esc('A39')
 await cat('A')
 await click(tile('A03'))
 await p.waitForTimeout(500)
 await l('#motionStage').hover()
 await p.mouse.down(); await at(100);await p.mouse.up(); await at(0)
 await esc('A03')
 await click(tile('A11'))
 await at(100)
 await click('#slow');await click('#rev')
 await p.waitForFunction(()=>Number(document.getElementById('progress').value)<70)
 await click('#play')
 const hold=await l('#progress').inputValue()
 await p.waitForTimeout(170)
 assert.equal(await l('#progress').inputValue(),hold)
 await click('#play');await at(100)
 await esc('A11')
 await p.goto(new URL('particles.html',entry).href)
 await l('.grid.P').waitFor()
 assert.equal(await l('.grid.P img').count(),10)
 const playhead=()=>l('#pFrame').inputValue()
 const shot=()=>l('#pStage canvas').evaluate(x=>x.toDataURL())
 const go=t=>l('#pFrame').evaluate((v,t)=>{v.value=t;v.dispatchEvent(new Event('input'))},t)
 for (let i=1;i<=10;i++){
   const id='P'+String(i).padStart(2,'0')
   await click(tile(id))
   await p.waitForFunction(t=>Number(document.querySelector('#pFrame').value)>t,Number(await playhead()))
   await go(250)
   const a=await shot()
   await go(590)
   assert((await shot())!==a,id+' movement')
   await go(250);await click('#pLow')
   assert((await shot())!==a,id+' density')
   await click('#pHalf');assert.equal(await l('#pHalf').getAttribute('aria-pressed'),'true')
   await click('#pReset')
   await p.waitForFunction(()=>+document.querySelector('#pFrame').value>0)
   await click('#pPlay')
   const at=await playhead();await p.waitForTimeout(85);assert.equal(await playhead(),at)
   if(i===7){
    await l('#pStage').click({position:{x:66,y:92}});await go(250)
    const off=await shot()
    await l('#pStage').click({position:{x:283,y:112}});await go(250)
    assert((await shot())!==off,'click target')
   }
   if(i===8)await click('#apply')
   await esc(id)
 }
 await click('#picks')
 assert.match(await l('#brief').inputValue(), /P08 收藏迸星/)
 await esc()
 await click(tile('P05'))
 await p.emulateMedia({reducedMotion:'reduce'})
 await p.waitForFunction(()=>document.querySelector('#pPlay').disabled)
 const held=await playhead();await p.waitForTimeout(130);assert.equal(await playhead(),held)
 await esc('P05')

 const counts={S:30,F:10,V:34,T:8,M:24,A:39,C:56,P:10,R:10}
 const allStudies=new Set()
 for(let k in counts){
   await cat(k)
   const ids=await l('.tile').evaluateAll(btns=>btns.map(b=>b.dataset.id))
   assert.equal(ids.length,counts[k])
   for(let id of ids){
     const btn=l(tile(id))
     await btn.scrollIntoViewIfNeeded()
     const before=await p.evaluate(()=>scrollY)
     await btn.focus();await btn.press('Enter')
     assert((await l('#code').innerText()).startsWith(id+' '))
     if(k==='A'){
       assert(await l('#slow').isDisabled())
       await at(100)
       await l('#progress').press('Home')
       const start=await l('#motionStage').innerHTML()
       await l('#progress').evaluate(e=>{e.value=45;e.dispatchEvent(new Event('input'))})
       assert.notEqual(await l('#motionStage').innerHTML(),start,id)
       await l('#play').press('Enter');await at(100)
       await l('#rev').press('Enter');await at(0)
     }
     if(k==='C'){
       await l('#cStage .cCanvas').first().waitFor()
       assert.equal(await l('dialog a[target=_blank]').count(),0)
       allStudies.add(await l('#cStudy').getAttribute('data-study'))
     }
     await esc(id)
     assert(Math.abs(await p.evaluate(()=>scrollY)-before)<2,id)
   }
 }
 assert.equal(allStudies.size,56)
 for(const [width,height] of [[768,880],[390,820],[320,560],[568,320]]){
   await p.setViewportSize({width,height})
   for(const k of Object.keys(counts)){
    await cat(k);await fit()
    const id=await l('.tile').first().getAttribute('data-id')
    await click(tile(id));await fit()
    await esc(id)
   }
 }
 assert.deepEqual(errors,[])
 console.log('PASS',b.version(),counts,'embedded studies',allStudies.size)
}finally{await b.close()}

