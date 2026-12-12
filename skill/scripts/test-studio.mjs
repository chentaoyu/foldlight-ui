// Offline checks. No packages are downloaded. Only the bundled example is opened.
import assert from "node:assert/strict"
import {pathToFileURL} from "node:url"
import {resolve} from "node:path"
const spec=process.env.PLAYWRIGHT_MODULE
const {chromium}=await (spec?import(pathToFileURL(resolve(spec)).href):import("playwright").catch(()=>import("playwright-core")))
const browser=await chromium.launch({channel:"chrome"})
const ctx=await browser.newContext({offline:true})
const failures=[],report={roundTrips:0,colors:0,modes:0}
const entry=new URL('../assets/studio/index.html',import.meta.url)
const p=await ctx.newPage(),l=s=>p.locator(s),click=s=>l(s).click(),key=k=>p.keyboard.press(k)
p.setDefaultTimeout(4000)
ctx.on('request',r=>{if(/^https?:/.test(r.url()))failures.push(r.url())})
ctx.on('requestfailed',r=>failures.push(r.failure().errorText))
p.on('pageerror',e=>failures.push(e.message))
p.on('console',m=>{if(m.type()==='error')failures.push(m.text())})
const pop='.pop:not([inert])',action=name=>p.getByRole('button',{name,exact:true})
const idle=()=>p.evaluate(()=>Promise.allSettled(document.getAnimations().map(x=>x.finished)))
const gone=()=>p.waitForFunction(()=>!document.querySelector('dialog').open)
const focus=s=>l(s).evaluate(b=>b===document.activeElement)
const assertFocus=async s=>assert(await focus(s),'Focus did not return to '+s)
const escapeDialog=async()=>{await key('Escape');await gone()}
const noOverflow=()=>p.evaluate(()=>[document.documentElement,document.querySelector('#scroll')].every(x=>x.scrollWidth<=x.clientWidth+2))
try{
 await p.setViewportSize({width:1366,height:850})
 await p.goto(entry.href)
 assert((await p.title()).startsWith('视觉选择'))
 // Check contrast of the generated role, not just the authored swatch.
 report.colors=await p.evaluate(()=>{
  let n=0
  for(const night of [false,true]){
   for(const [t,pair] of [...themes.map(x=>[x,null]),...covers.map(pair=>[themes[0],pair])]){
    const [a,b]=tones(t,night,pair),s=night?blend(b,'ffffff',.06):'ffffff'
    if(Math.min(...[b,s,night?'111821':'ffffff',blend(s,a,.25)].map(x=>contrast(a,x)))<4.5)throw Error('Palette contrast')
    n++
   }
  }
  return n
 })
 assert.equal(report.colors,220)
 // Pointer hover, press, then release outside should not click.
 const open=l('#settings')
 await open.hover();await idle();const shadow=await open.evaluate(e=>getComputedStyle(e).boxShadow)
 assert(shadow!=='none')
 await p.mouse.down();await idle()
 assert((await open.evaluate(e=>getComputedStyle(e).transform))!=='none')
 await p.mouse.move(8,8);await p.mouse.up()
 assert(!await l('dialog').isVisible())
 const x=await l('#preview').boundingBox()
 await open.click()
 // Early exit while the dialog is still entering.
 assert(await p.evaluate(()=>document.querySelector('.box').getAnimations().length>0))
 assert(Math.abs((await l('#preview').boundingBox()).x-x.x)<=1)
 await key('Escape')
 assert(await p.evaluate(()=>document.querySelector('.box').getAnimations().length>0))
 await gone();await assertFocus('#settings')
 assert.equal(await p.evaluate(()=>document.documentElement.style.overflow),'')
 // Walk all ten layouts. The first pass uses animation, the narrow passes use reduced motion.
 for(const width of [1366,390,320]){
   await p.setViewportSize({width,height:width===320?640:844})
   await p.emulateMedia({reducedMotion:width===1366?'no-preference':'reduce'})
   for(let i=0;i<10;i++){
    await l('#presets button').nth(i).click()
    await idle()
    assert(await noOverflow(),width+' preset '+i+' overflow')
    await click('#sort')
    const current=l(pop+' [aria-selected=true]')
    assert(await current.isVisible());await key('ArrowDown');await key('Escape');await assertFocus('#sort')
    const target=l('[data-open]').nth(11)
    await target.scrollIntoViewIfNeeded()
    const id=await target.getAttribute('data-open')
    const getPos=()=>p.evaluate(()=>[window.scrollY,$('scroll').scrollTop,document.querySelector('.rail')?.scrollLeft||0])
    const pos=await getPos()
    await target.click();await idle()
    assert.equal(await l('#dialogTitle').innerText(),await target.innerText())
    assert(await p.evaluate(()=>document.documentElement.style.overflow==='hidden'))
    await escapeDialog()
    await assertFocus('[data-open="'+id+'"]')
    const end=await getPos()
    assert(pos.every((v,j)=>Math.abs(v-end[j])<=2),'Position '+[width,i,pos,end])
    report.roundTrips++
   }
 }
 // Every palette in both light/dark must reach the portal, keyboard can back out one layer.
 await p.setViewportSize({width:390,height:720})
 for(let k=0;k<2;k++){
  for(let i=0;i<10;i++){
   await l('#presets button').nth(i).click()
   await click('#settings')
   await click('#leading')
   assert(await p.evaluate(()=>{
     const el=document.querySelector('.pop:not([inert])'),rect=el.getBoundingClientRect()
     return rect.top>=0&&rect.right<=innerWidth&&rect.bottom<=innerHeight&&getComputedStyle(el).backgroundColor===getComputedStyle(document.querySelector('.panel')).backgroundColor
   }))
   await key('Escape');await assertFocus('#leading');await escapeDialog();await assertFocus('#settings');report.modes++
  }
  await click('#mode')
 }
 await l('#presets button').first().click()
 await click('#settings');await l('#titleInput').fill('  ')
 await action('应用设置').click();await assertFocus('#titleInput')
 assert.equal(await l('#titleInput').getAttribute('aria-invalid'),'true')
 await l('#titleInput').fill('校验示例');await click('#center');await click('#mark')
 await l('#size').press('End');assert.equal(await l('#size').inputValue(),'24');assert(await l('#plus').isDisabled())
 await click('#leading');await key('End');await key('Enter')
 await action('应用设置').click();await gone()
 assert.equal(await l('#name').innerText(),'校验示例')
 await l('[data-open]').first().click();assert(await l('dialog.full').isVisible())
 assert.equal(await l('.reading').evaluate(e=>getComputedStyle(e).fontSize),'24px')
 await escapeDialog()
 // Multi-select draft, IME, half-selected rows, and batch undo.
 await click('#filter');await l(pop+' input').first().check();await key('Escape')
 assert.equal(await l('[data-open]').count(),36)
 await click('#filter');await l(pop+' input').first().check();await action('应用').click()
 assert.equal(await l('[data-open]').count(),12)
 await l('[data-check]').first().check();assert(await l('#all').evaluate(b=>b.indeterminate))
 const readBefore=await l('.titleBtn.read').count()
 await click('#all');await click('#batch');assert.equal(await l('.titleBtn.read').count(),12)
 await click('#undo');assert.equal(await l('.titleBtn.read').count(),readBefore)
 await l('#query').dispatchEvent('compositionstart');await l('#query').fill('无此关键字')
 assert.equal(await l('[data-open]').count(),12)
 await l('#query').dispatchEvent('compositionend');assert.equal(await l('[data-open]').count(),0)
 await action('清除筛选').click()
 await click('#more');await key('ArrowRight');await key('Escape')
 assert.equal(await l(pop+' [data-sub]').count(),2)
 await key('ArrowDown');await key('ArrowRight');await p.getByRole('menuitemradio',{name:'加载失败'}).click()
 await action('重试').click();assert.equal(await l('#list').getAttribute('aria-busy'),'true')
 await p.waitForSelector('[data-open]')
 const generic=async()=>{
   const copy=await p.evaluate(()=>plan())
   assert.match(copy,/未指定参考任务/)
   assert.doesNotMatch(copy,/日报|简报|日历|期次|行情|作者|阅读次数|交易日/)
 }
 await generic()
 await click('#projects')
 assert.equal(await l('.families button[aria-pressed=true]').count(),0)
 await l('.families button').nth(0).click()
 await l('#tasks input').nth(3).check()
 await key('Escape');await gone()
 await generic()
 await click('#projects')
 for(const [idx,task,id] of [[3,'服务预约',2],[5,'图片编辑',0],[0,'市场日报',3]]){
   await l('.families button').nth(idx).click()
   assert.equal(await l('#tasks input:checked').count(),0)
   await l('#tasks input').nth(id).check()
   await l('#actions button').first().click();await gone()
   const copy=await p.evaluate(()=>plan())
   assert(copy.includes(task))
   if(idx)assert.doesNotMatch(copy,/日报|期次|访问量/)
   await click('#projects')
 }
 await action('清除任务').click();await gone()
 await generic()
 await click('#projects');assert.equal(await l('.families button').count(),12)
 await l('.families button').nth(2).click();await l('#tasks input').nth(1).check();await l('#actions button').first().click();await gone()
 await click('#elements');assert.equal(await l('#checks input').count(),77)
 await l('#findCheck').fill('hover');assert(await l('#checks input').count()>0);await action('应用清单').click();await gone()
 await click('#colors');assert.equal(await l('.palette-grid button').count(),100)
 await l('.palette-grid button').first().click();await gone()
 const selectedPlan = await p.evaluate(()=>plan())
 assert(selectedPlan.includes('工单台') && selectedPlan.includes('001'))
 assert.match(selectedPlan,/6 个.*方向.*5～6 版/)
 assert(await l('#replay').isDisabled())
 assert.equal(report.roundTrips,30);assert.equal(report.modes,20);assert.deepEqual(failures,[])
 console.log('PASS',browser.version(),report)
}finally{await browser.close()}
