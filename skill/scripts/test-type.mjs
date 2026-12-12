// Run locally with Chrome and Playwright. Only sample strings are used.
import assert from 'node:assert/strict'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
const spec=process.env.PLAYWRIGHT_MODULE
const {chromium}=await (spec?import(pathToFileURL(resolve(spec)).href):import("playwright").catch(()=>import("playwright-core")))
const b=await chromium.launch({channel:'chrome'})
const ctx=await b.newContext({offline:true,viewport:{width:1210,height:880}})
const p=await ctx.newPage(),c=await ctx.newCDPSession(p)
const errors=[],outside=[]
p.on('console',msg=>{if(['error','warning'].includes(msg.type()))errors.push(msg.text())})
p.on('pageerror',e=>errors.push(e.message))
p.on('request',r=>{if(/^https?:/.test(r.url()))outside.push(r.url())})
const at=s=>p.locator(s),tap=s=>at(s).click(),ready=()=>p.evaluate(()=>document.fonts.ready.then(()=>true))
async function platform(selector){
 await ready()
 const {root}=await c.send('DOM.getDocument')
 const {nodeId}=await c.send('DOM.querySelector',{nodeId:root.nodeId,selector})
 return (await c.send('CSS.getPlatformFontsForNode',{nodeId})).fonts
}
async function esc(){
 await p.keyboard.press('Escape')
 await at('dialog').waitFor({state:'hidden'})
}
const fit=async()=>assert(await p.evaluate(()=>[document.documentElement,document.querySelector('dialog .content'),document.querySelector('.typeSheet')].every(x=>!x||x.scrollWidth<=x.clientWidth+1)))
p.setDefaultTimeout(5000)
try{
 const url=new URL('../assets/studio/type.html',import.meta.url)
 await p.goto(url.href)
 await at('.grid.F').waitFor()
 await c.send('DOM.enable')
 await c.send('CSS.enable')
 await ready()
 const hFonts=['NotoSerifSC','NotoSerifSC','LXGWWenKai','NotoSansSC','NotoSansSC','NotoSansSC','ZCOOLXiaoWei','MaShanZheng','ZCOOLKuaiLe','Fusion-Pixel']
 const stats=[]
 await tap('[data-id=F01]')
 for(const [i,name] of hFonts.entries()){
   if(i)await tap('#fMove [data-step="1"]')
   const fs=await platform('#ft')
   const desc=fs.map(f=>[f.postScriptName,f.isCustomFont,f.glyphCount])
   assert(fs.some(f=>f.isCustomFont&&f.postScriptName.includes(name)&&f.glyphCount===4),JSON.stringify(desc))
   stats.push(desc)
 }
 assert(await at('#f1').isDisabled())
 await tap('#fMove [data-step="1"]')
 assert.equal(await at('#title').innerText(),'报刊标题')
 await tap('#fSys')
 assert(!(await platform('#ft')).some(f=>f.isCustomFont))
 await tap('#fSys')
 await tap('[data-role="5"][data-index="2"]')
 assert((await platform('#fRead p')).some(f=>f.postScriptName.includes('LXGWWenKai')))
 const widths=[]
 for (let i=0;i<=1;i++){
   await tap('[data-role="6"][data-index="'+i+'"]')
   const fonts=await platform('#fTable tbody .fNum')
   assert(fonts.some(f=>f.isCustomFont&&f.postScriptName.includes(i?'JetBrainsMono':'MonaSans')),JSON.stringify(fonts))
   const values=await at('#fTable tbody .fNum').first().evaluate(el=>{
     const sp=document.createElement('span');sp.style.display='inline-block';el.appendChild(sp)
     const vals=Array.from('0123456789',d=>{sp.textContent=d;return sp.getBoundingClientRect().width})
     sp.remove();return vals
   })
   assert(Math.max(...values)-Math.min(...values)<.05)
   widths.push(values[0])
 }
 await at('#f3').press('ArrowRight');await tap('#apply')
 await at('#f3').press('ArrowRight')
 assert.equal(await at('#apply').innerText(),'保存调整')
 await tap('#apply');await tap('[data-tab="2"]')
 await tap('#ftMore');await tap('#ftUnderline')
 assert(await at('#ft').evaluate(e=>getComputedStyle(e).textDecorationLine==='underline'))
 await esc()
 assert(await at('[data-id=F01]').evaluate(el=>el===document.activeElement))
 await tap('[data-k=R]');await tap('[data-id=R01]');await tap('#apply');await tap('#apply')
 const brief=await at('#brief').inputValue()
 for(const pattern of ['F01','S06','暖纸限题头','正文 霞鹜文楷 19px','数字 JetBrains Mono'])assert(brief.includes(pattern),brief)
 await esc();await p.reload();await at('.grid.F').waitFor()
 await tap('#picks')
 assert.equal(await at('#brief').inputValue(),brief)
 await esc()
 const text='排版测试𠮷 <button>only local</button> ID 2026-08-08 -1.88% ¥3,108.11'
 await at('#typeText').fill(text)
 await tap('#unify');assert.equal(await at('.typeArt.neutral').count(),10)
 await tap('[data-id=F01]')
 assert.equal(await at('#ft').innerText(),text)
 assert.match(await at('#fStatus').innerText(),/𠮷/)
 assert((await platform('#ft')).some(f=>f.postScriptName.includes('LXGWWenKai')))
 assert(!(await p.evaluate(()=>JSON.stringify(localStorage))).includes('only local'))
 await tap('#fDark');await tap('#fNarrow')
 for(const width of [390,320]){
   await p.setViewportSize({width,height:760})
   for(const size of ['100%','200%']){
     await p.evaluate(s=>document.documentElement.style.fontSize=s,size)
     for(const i of [0,1,2]){await tap('[data-tab="'+i+'"]');await fit()}
   }
 }
 await esc()
 assert.deepEqual(outside,[])
 assert.deepEqual(errors,[])
 console.log('PASS',b.version(),JSON.stringify(stats),'digit widths px',widths)
}finally{await b.close()}
