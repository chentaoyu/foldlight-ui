// Check the dated test records and the card states. Does not grant any new badges.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
const mod=process.env.PLAYWRIGHT_MODULE
const {chromium}=await (mod?import(pathToFileURL(resolve(mod))):import('playwright').catch(()=>import('playwright-core')))
const source=new URL('../assets/studio/atlas.html',import.meta.url)
const url=process.argv[2]||source.href
const browser=await chromium.launch({channel:'chrome'})
try{
 const p=await browser.newPage({reducedMotion:'reduce',viewport:{width:1280,height:920},offline:url.startsWith('file:')})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('console',m=>{if(['warning','error'].includes(m.type()))errors.push(m.text())})
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
 p.setDefaultTimeout(5000)
 const at=s=>p.locator(s),click=s=>at(s).click()
 const visit=async id=>{await p.goto(url+'?view='+id);await at('[data-id]').first().waitFor()}
 await visit('F')
 const meta=await p.evaluate(()=>window.atlasTested)
 assert(meta&&meta.version===1&&meta.date&&meta.chrome)
 for(const [path,hash] of Object.entries(meta.sources)){
   assert(/^[\w.-]+\.(css|js|html)$/.test(path))
   const bytes=url.startsWith('file:')?readFileSync(new URL(path,source)):await (await p.request.get(new URL(path,url).href)).body()
   assert.equal(createHash('sha256').update(bytes).digest('hex'),hash,path+' changed. Revisit affected records before deployment.')
 }
 for(const width of [320,390,801,1280]){
   await p.setViewportSize({width,height:920})
   const count=await p.evaluate(async()=>{
     let n=0
     for(const k of Object.keys(types)){
       category(k)
       const visible=Array.from(results.querySelectorAll('.tile'))
       let checked=0
       for(const card of visible){
         const id=card.dataset.id,record=atlasTested.items[id]
         const tick=card.querySelector('.proofMark')
         if(record?.status!=='pass'){if(tick)throw Error(id+' not tested');continue}
         const label=record.variance?'AI 已验证 · 有轻微色差':'AI 已验证'
         if(!tick||tick.getAttribute('aria-label')!==label||!tick.title)throw Error(id+' missing check')
         if(tick.classList.contains('variance')!==!!record.variance)throw Error(id+' wrong color')
         const {left,width,top}=tick.getBoundingClientRect(),box=card.getBoundingClientRect()
         if(width<14||left<box.left||left+width>box.right+1||top<box.top||card.scrollWidth>card.clientWidth+1)throw Error(id+' clipped')
         checked++
         receipts.explain(list[id])
         if(record.variance&&!$('#proofWhat').textContent.includes('相差 1 级'))throw Error(id+' missing note')
         if($('#proofPanel').hidden||!$('#proofWhen').textContent.startsWith(id)||!$('#proofWhat').textContent.includes(record.sample))throw Error(id+' wrong receipt')
       }
       if(checked&&$('#proofCount b').textContent!==checked+' / '+visible.length)throw Error(k+' wrong category count')
       n+=checked
     }
     return n
   })
   assert.equal(count,Object.values(meta.items).filter(r=>r.status==='pass').length)
 }
 // Search, add to combination and step through adjacent items.
 await at('#q').fill('F01')
 await click('[data-id="F01"] .proofMark')
 await click('#proofPanel summary')
 assert.match(await at('#proofWhat').innerText(),/单独渲染标题/)
 await click('#apply')
 await p.keyboard.press('Escape')
 assert.equal(await at('[data-id="F01"] em').textContent(),'已选')
 assert(await at('[data-id="F01"] .proofMark').isVisible())
 await click('#picks')
 assert(!await at('#proofPanel').isVisible())
 await p.keyboard.press('Escape')
 await click('[data-k="C"]')
 await click('[data-id="C1.1"]')
 await click('#proofPanel summary')
 await click('#cMove button[data-step="1"]')
 assert(!(await at('#proofPanel').evaluate(e=>e.open)))
 assert.match(await at('#proofWhen').textContent(),/^C1\.2\s/)
 await p.keyboard.press('Escape')
 // Unverified, failed and edited entries must not inherit marks.
 const missing=await p.evaluate(()=>{
   const has=id=>!!document.querySelector('[data-id="'+id+'"] .proofMark')
   delete atlasTested.items.S01
   atlasTested.items.S02.status='failed'
   list.S06[2]+=' edited'
   category('S')
   const ticks=[has('S01'),has('S02'),has('S06')]
   category('R')
   ticks.push(has('R01'))
   receipts.explain(list.S06)
   ticks.push(!$('#proofPanel').hidden)
   return ticks
 })
 assert(missing.every(x=>!x))
 assert.deepEqual(errors,[])
 console.log('PASS',Object.keys(meta.items).length,'records, hashes, marks, selection, arrows and negative cases')
}finally{await browser.close()}
