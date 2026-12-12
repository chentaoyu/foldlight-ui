// Local only. Requires a preinstalled Playwright module and Chrome.
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
import {readFileSync,existsSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {resolve} from 'node:path'
const spec=process.env.PLAYWRIGHT_MODULE
const {chromium}=await (spec?import(pathToFileURL(resolve(spec)).href):import("playwright").catch(()=>import("playwright-core")))
const b=await chromium.launch({channel:'chrome'})
const c=await b.newContext({offline:true,hasTouch:true,viewport:{width:1250,height:960}})
const p=await c.newPage()
const errors=[]
const market=process.argv.includes('--market')
const themeCount=34
const sourcesLoaded=new Set()
p.on('request',r=>sourcesLoaded.add(new URL(r.url()).pathname.split('/').at(-1)))
p.on('pageerror',e=>errors.push(e.message))
p.on('console',m=>{if(m.type()==='warning'||m.type()==='error')errors.push(m.text())})
c.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())})
const root=new URL('../',import.meta.url)
const manifest=JSON.parse(readFileSync(new URL('assets/chart-sources/manifest.json',root),'utf8'))
const l=s=>p.locator(s), click=s=>l(s).click(),esc=async()=>{await p.keyboard.press('Escape');await l('dialog').waitFor({state:'hidden'})}
const val=()=>l('#vPlot').getAttribute('aria-valuenow')
async function graph(k){
 const button=l('dialog [data-kind="'+k+'"]')
 if(!await button.isVisible())await click('dialog .v-more summary')
 await button.click()
}
const find=id=>click('[data-id="'+id+'"]')
const next=()=>click('#vMove [data-step="1"]')
p.setDefaultTimeout(4800)
try{
 for(const r of manifest){
  const file=readFileSync(new URL(r.local,root))
  assert.equal(createHash('sha1').update('blob '+file.length+'\0').update(file).digest('hex'),r.blob)
 }
 await p.goto(new URL('assets/studio/charts.html',root).href)
 await l('.grid.V').waitFor()
 assert.equal(await l('.grid.V .tile').count(),themeCount)
 assert(!sourcesLoaded.has('chart-data.js')&&!sourcesLoaded.has('chart-market.js'))
 if(market){
  sourcesLoaded.clear()
  await click('#vCase')
  await l('.grid.V').waitFor()
  assert(sourcesLoaded.has('chart-data.js'))
 }
 await p.evaluate(()=>document.fonts.ready.then(()=>true))
 assert.equal(await p.evaluate(()=>chartModel.plots.length),market?8:26)
 assert.equal(sourcesLoaded.has('chart-patterns.js'),!market)
 assert.equal(sourcesLoaded.has('chart-families.js'),!market)
 if(market){
 const summary=await p.evaluate(()=>{
  const d=chartModel.data, sum=(k,v)=>d[k][2].reduce((s,r)=>s+r[v],0)
  return [d.折线[2].length,d.折线[2][120][0],d.折线[2][121][0],d.折线[2].at(-1),d.蜡烛[2].at(-1).at(-1),sum('成交柱',1),sum('环形',1),sum('环形',2),d.排名条[2].length]
 })
 assert.deepEqual(summary.slice(0,5),[241,'11:30','13:01',['15:00',-1.24,-1.6],3618.69])
 assert(Math.abs(summary[5]-9341.60)<.001 && Math.abs(summary[6]-9341.60)<.001 && Math.abs(summary[7]-100)<.001)
 assert.equal(summary[8],11)
 }else{
  const summary=await p.evaluate(()=>{
   const d=chartModel.data, sum=(k,v)=>d[k][2].reduce((s,r)=>s+r[v],0)
   return [d.折线[2].length,d.区间[2].every(([,a,b,c])=>0<a&&a<b&&b<c&&c<=360),
    sum('柱状',1)===sum('环形',1),Math.abs(sum('环形',2)-100)<.001]
  })
  assert.deepEqual(summary,[16,true,true,true])
  const patterns=await p.evaluate(()=>{
   const d=chartModel.data
   const sum=(k,column)=>d[k][2].reduce((total,row)=>total+(row[column]??0),0)
   return {
    pairs:d.哑铃[2].every(([,before,after,change])=>change===after-before),
    targets:d.子弹[2].every(([,actual,goal,gap])=>gap===actual-goal),
    total:d.瀑布[2][0][2]+sum('瀑布',1)===d.瀑布[2].at(-1)[2],
    nulls:d.日历热力[2].filter(row=>row[2]===null).length,
    zeros:d.日历热力[2].filter(row=>row[2]===0).length,
    parts:sum('矩形树',3),flows:sum('桑基',3)
   }
  })
  assert.deepEqual(patterns,{pairs:true,targets:true,total:true,nulls:1,zeros:1,parts:100,flows:140})
  const newSamples=await p.evaluate(()=>{
   const data=chartModel.data
   const sum=(kind,column)=>data[kind][2].reduce((total,row)=>total+row[column],0)
   const count=data.漏斗[2].map(row=>row[1])
   return {
    histogram:sum('直方图',3),
    orderedBox:data.箱线[2].every(([,low,q1,med,q3,high])=>low<=q1&&q1<=med&&med<=q3&&q3<=high),
    outliers:data.箱线[2].reduce((sum,row)=>sum+row[6].length,0),
    funnel:count.every((value,i)=>i===0||value<=count[i-1]),
    sunburst:sum('旭日',2),
    tree:sum('树图',3),
    chords:sum('和弦',3)
   }
  })
  assert.deepEqual(newSamples,{histogram:45,orderedBox:true,outliers:2,funnel:true,sunburst:1000,tree:1000,chords:103})
 }
 const ratios=await p.evaluate(()=>{
   const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255)
   const lum=c=>c.reduce((s,v,i)=>s+(v<=.04045?v/12.92:((v+.055)/1.055)**2.4)*[.2126,.7152,.0722][i],.05)
   const ratio=(x,y)=>Math.max(lum(x),lum(y))/Math.min(lum(x),lum(y))
   const orders=[...chosen],low=[21,21]
   for(const r of inType('V')) for(const t of inType('T')){
     chosen=[t[0]]
     const c=chartModel.profile(r,true),bg=rgb(c.base),ink=rgb(c.ink)
     for(const color of [c.A,c.B,c.up,c.down])low[0]=Math.min(low[0],ratio(rgb(color),bg))
     for(const v of [-5,5,0,...chartModel.data.热力[2].map(a=>a[2])])low[1]=Math.min(low[1],ratio(...chartModel.thermal(c,v).map(rgb)))
   }
   chosen=orders
   return low
 })
 console.log('min mark and heat label contrast',ratios)
 assert(ratios[0]>=3&&ratios[1]>=4.5)
 await click('#vTypes [data-kind="折线"]')
 assert.equal(await l('.grid.V [data-series]').count(),themeCount*(market?4:2))
 await find('V01')
 const plot=l('#vPlot')
 await plot.hover({position:{x:110,y:100}})
 assert(await l('#vTip').isVisible())
 await plot.click({position:{x:110,y:100}})
 const locked=await val()
 await plot.hover({position:{x:245,y:95}})
 assert.equal(await val(),locked)
 await click('#vContext')
 assert(await l('#vArticle').isVisible())
 await next()
 assert(await l('#vArticle').isVisible())
 assert.equal(await l('.v-board').getAttribute('data-page'),'S07')
 await click('#vContext')
 assert.equal(await val(),locked)
 assert.equal(await l('#vPin').getAttribute('aria-pressed'),'true')
 await click('#vLegend [data-series="1"]')
 assert.equal(await l('#vPlot path[data-series="2"]').count(),0)
 assert.equal(await l('#vLegend [data-series="0"]').getAttribute('aria-disabled'),'true')
 await plot.press('End')
 assert.match(await l('#vVal').innerText(),market?/15:00/:/D16/)
 await plot.press('Home')
 assert.match(await l('#vVal').innerText(),market?/09:30/:/D01/)
 await click('#vTab')
 assert.equal(await l('#vTable tbody tr').count(),market?241:16)
 await click('#vTab');assert.equal(await val(),'1')
 await click('#vFull');await esc()
 assert.equal(await p.evaluate(()=>document.activeElement.dataset.id),'V01')
 await find('V09');await graph(market?'蜡烛':'区间');await click('#apply')
 assert.match(await l('#vUsing').innerText(),/F02.*T02/)
 await esc();await p.reload();await click('#picks')
 const copy=await l('#brief').inputValue()
 assert.match(copy,/V09/);assert.match(copy,market?/图表用蜡烛/:/图表用区间/);assert.match(copy,/F02/);assert(!copy.includes('V02'))
 assert.doesNotMatch(copy,/日报|上证|科创|收盘|路径 A|完成率|2026|午休/)
 assert.match(copy,/目标平台/)
 await esc()
 await p.emulateMedia({reducedMotion:'reduce'})
 await find('V01')
 const combos=await p.evaluate(themeCount=>{
   const tests=[],sources=[]
   for(let i=0;i<themeCount;i++){
     const id=document.querySelector('#code').textContent.slice(0,3)
     sources.push(document.querySelector('.v-foot a').href)
     for(const k of chartModel.plots){
      document.querySelector('dialog [data-kind="'+k+'"]').click()
      const s=document.querySelector('#vPlot'),v=s.querySelector('svg'),n=chartModel.data[k][2].length
      if(!v||!v.querySelector('.v-marks > *')||/NaN|Infinity/.test(v.outerHTML))throw Error(id+' '+k)
      s.dispatchEvent(new KeyboardEvent('keydown',{key:'End'}))
      if(s.getAttribute('aria-valuenow')!=n)throw Error('Bad selection')
      if(v.querySelector('.v-marks').getAnimations().length)throw Error('Unexpected motion')
      document.querySelector('#vTab').click()
      if(document.querySelectorAll('#vTable tbody tr').length!==n)throw Error('Missing rows')
      document.querySelector('#vTab').click()
      tests.push(id+k)
     }
     document.querySelector('#vMove [data-step="1"]').click()
   }
   return {count:new Set(tests).size,sources}
 },themeCount)
 assert.equal(combos.count,themeCount*(market?8:26))
 assert.equal(new Set(combos.sources).size,themeCount)
 combos.sources.forEach(x=>assert(existsSync(new URL(x)),x))
 if(!market){
   await graph('和弦')
   assert.equal(await l('.v-board').getAttribute('data-plot'),'和弦')
   assert.equal(await l('dialog .v-more').getAttribute('open'),null)
   assert.match(await l('dialog .v-more summary').innerText(),/和弦/)
   await graph('日历热力')
   await plot.press('Home')
   await plot.press('ArrowDown')
   assert.equal(await val(),'8')
   await plot.press('ArrowRight')
   assert.equal(await val(),'9')
   await plot.press('ArrowRight')
   await plot.press('ArrowRight')
   await plot.press('ArrowRight')
   assert.match(await l('#vVal').innerText(),/缺数据/)
 }
 for(const width of [550,390,320]){
   await p.setViewportSize({width,height:730})
   await p.evaluate(()=>document.fonts.ready.then(()=>true))
   for (const k of await p.evaluate(()=>chartModel.plots)){
     await graph(k)
     await plot.tap({position:{x:60,y:115}})
     assert.equal(await l('#vPin').getAttribute('aria-pressed'),'true')
     const fit=await p.evaluate(()=>{
       const spans=[document.documentElement,...document.querySelectorAll('dialog,.content,.v-board')].every(o=>o.scrollWidth<=o.clientWidth+2)
       const s=document.querySelector('#vPlot svg')
       return spans&&Array.from(s.querySelectorAll('text')).every(el=>{
        const box=el.getBBox();return box.x>=-1&&box.x+box.width<=s.viewBox.baseVal.width+1
       })
     })
     assert(fit,'overflow '+width+' '+k)
   }
 }
 await esc()
 if(market){
  sourcesLoaded.clear()
  await click('#vCase')
  await l('.grid.V').waitFor()
  await click('#picks')
  const copy=await l('#brief').inputValue()
  assert.match(copy,/V09/)
  assert.doesNotMatch(copy,/日报|蜡烛|上证|成交|盘前|午休|行情/)
  assert.equal(await p.evaluate(()=>typeof chartData),'undefined')
 }
 assert(!sourcesLoaded.has('chart-data.js')&&!sourcesLoaded.has('chart-market.js'))
 assert.deepEqual(errors,[])
 console.log('PASS',b.version(),combos.count,'charts /',manifest.length,'verified source files')
}finally{await b.close()}
