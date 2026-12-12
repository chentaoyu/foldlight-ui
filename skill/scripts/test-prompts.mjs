// Checks all catalog entries without touching the OS clipboard. Works offline and against a local deployment.
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const mod=process.env.PLAYWRIGHT_MODULE
const {chromium}=await (mod?import(pathToFileURL(resolve(mod))):import('playwright').catch(()=>import('playwright-core')))
const url=process.argv[2]||new URL('../assets/studio/atlas.html',import.meta.url).href
const b=await chromium.launch({channel:'chrome'})
try{
 const p=await b.newPage({reducedMotion:'reduce',offline:url.startsWith('file:'),viewport:{width:390,height:790}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
 p.setDefaultTimeout(5000)
 await p.addInitScript(()=>{
   Object.defineProperty(navigator,'clipboard',{value:{async writeText(s){
     if(window.pending)await new Promise(resolve=>{window.finish=resolve})
     if(window.denied)throw new Error('clipboard denied')
     window.clip=s
   }}})
 })
 const at=s=>p.locator(s),click=s=>at(s).click()
 const open=async id=>{await p.goto(url+'?view='+id);await at('#copyPrompt').waitFor()}
 const copy=async()=>{await click('#copyPrompt');return p.evaluate(()=>window.clip)}
 const restore=async s=>{
   const query=s.match(/atlas\.html(\?view=\S+)/)[1]
   assert(query.includes('&tune1=')&&!query.includes('PRIVATE_'))
   await p.goto(url+query)
   await at('#copyPrompt').waitFor()
   await p.waitForFunction(()=>!document.getElementById('copyPrompt').disabled)
   assert.equal(await at('#num').textContent(),'0')
   assert((await copy()).includes(query),query)
 }
 await open('C1.1')
 await p.waitForFunction(()=>!document.getElementById('copyPrompt').disabled)
 const entries=await p.evaluate(async()=>{
   const result=[]
   for(const r of atlasData){
     const id=r[0]
     show(id,null)
     await Promise.resolve()
     if($('#copyPrompt').disabled||!$('#copyPrompt').offsetWidth)throw Error(id)
     window.clip=''
     $('#copyPrompt').click()
     await Promise.resolve()
     if(!$('#copyPrompt').classList.contains('done'))throw Error(id+' copy failed')
     result.push([id,name(id),window.clip])
   }
   return result
 })
 const faces=readFileSync(new URL('../assets/fonts/faces.css',import.meta.url),'utf8')
 for(const [id,label,s] of entries){
   assert(s.includes(label)&&s.includes('?view='+id)&&s.includes('验收')&&s.includes('跳过多轮选型'),id)
   assert(!/undefined|\bNaN\b|\[object Object\]|file:\/\/\/|未能完整加载/.test(s),id)
   if(id[0]==='F')for(const [,alias,path] of s.matchAll(/(vc-[\w-]+) → (.*)/g)){
     assert(faces.split('\n').some(line=>line.includes('family:'+alias+';')&&line.includes('"'+path+'"')),alias)
   }
 }
 assert(entries.length>=188)
 await open('F01')
 await p.evaluate(()=>{
   $('#typeText').value='PRIVATE_TITLE'
   $('#fUI input').value='PRIVATE_NOTE'
   $('#ft').textContent=$('#typeText').value
 })
 for(const i of [0,1,2,3,4])await at('#f'+i).press('ArrowRight')
 await click('[data-role="5"][data-index="2"]')
 await click('[data-role="6"][data-index="1"]')
 await click('#promptPanel summary')
 await at('#promptScope').fill('文章页标题与正文')
 let s=await copy()
 for(const value of ['文章页标题与正文','37px','850','0.01em','霞鹜文楷 18px','行高 1.8','数字 JetBrains Mono','--t-size: 2.3125rem'])assert(s.includes(value),value)
 assert(!s.includes('PRIVATE_'))
 assert.equal(await at('#promptText').inputValue(),s)
 assert.equal(await at('#num').textContent(),'0')
 await p.evaluate(()=>window.denied=true)
 await click('#copyPrompt')
 assert(await at('#promptText').evaluate(el=>document.activeElement===el&&el.selectionStart===0&&el.selectionEnd===el.value.length))
 assert((await at('#copyHelp').textContent()).includes('Ctrl+C'))
 // A late clipboard rejection must not select text on a different item.
 await p.evaluate(()=>{window.pending=true;$('#copyPrompt').click();$('#fMove [data-step="1"]').click();window.finish()})
 assert.equal(await at('#promptScope').inputValue(),'')
 assert.equal(await at('#promptText').inputValue(),'')
 await restore(s)
 assert.equal(await at('#f1').inputValue(),'850')
 await open('C1.1')
 await click('[data-mode="compare"]')
 await click('#cSlow')
 await at('#cTime').fill('1.05')
 s=await copy()
 for(const value of ['FLIP','350ms','520ms','1.05s / 6s','¼×','cubic-bezier(.32, .72, 0, 1)','中途返回'])assert(s.includes(value),value)
 await restore(s)
 await click('[data-mode="before"]')
 assert(!(await copy()).includes('FLIP'))
 await open('M05')
 await at('#angle').fill('80')
 s=await copy()
 for(const value of ['15°','blur(23px)','feTurbulence','opacity: 0.08'])assert(s.includes(value),value)
 await restore(s)
 for(const id of ['A11','A26','P05']){
   await open(id)
   await at(id.startsWith('A')?'#progress':'#pFrame').fill('43')
   const prompt=await copy()
   if(id==='A26')assert(prompt.includes('无百分比')&&prompt.includes('实际状态')&&prompt.includes('评审帧 43%'))
   await restore(prompt)
 }
 await open('A39')
 await p.evaluate(()=>{
   $('#rippleX').value='76'
   $('#rippleY').value='142'
 })
 await at('#progress').fill('43')
 s=await copy()
 assert(s.includes('76, 142')&&s.includes('https://github.com/m1ckc3s/ripple'))
 await restore(s)
 assert.equal(await at('#rippleX').inputValue(),'76')
 assert.equal(await at('#rippleY').inputValue(),'142')
 assert.equal(await at('#progress').inputValue(),'43')
 await open('V01')
 await click('.vTypes [data-kind="面积"]')
 assert((await copy()).includes('图形选「面积」'))
 await restore(await copy())
 await open('V22')
 s=await copy()
 assert.match(s,/图形选「桑基」/)
 assert.match(s,/非负数量/)
 assert.match(s,/chart-patterns\.js/)
 assert.match(s,/sankey-simple\.ts\.txt/)
 await restore(s)
 assert.equal(await at('.v-board').getAttribute('data-plot'),'桑基')
 await open('V34')
 s=await copy()
 assert.match(s,/图形选「直方图」/)
 assert.match(s,/分箱边界/)
 assert.match(s,/chart-family-render\.js/)
 assert.match(s,/bar-histogram\.ts\.txt/)
 await restore(s)
 assert.equal(await at('.v-board').getAttribute('data-plot'),'直方图')
 await p.keyboard.press('Escape')
 await click('#picks')
 assert(!await at('#copyPrompt').isVisible())
 await p.keyboard.press('Escape')
 await click('#updates')
 assert(!await at('#promptPanel').isVisible())
 assert.deepEqual(errors,[])
 console.log('PASS',entries.length,'single prompts, scope, drafts, privacy, fallback, stale copy, study modes, material and plot')
}finally{await b.close()}
