// Shared presentation and labels for the active sample.
const chartModel=(()=>{
 const rows=(n,fn)=>Array.from({length:n},(_,i)=>fn(i))
 const percent=x=>(x>0?'+':x<0?'−':'')+Math.abs(x).toFixed(2)
 const amount=x=>x.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})
 const sample=chartExample(rows,percent,amount)
 const {total,market}=sample
 const patterns=market||typeof chartPatterns==='undefined'?null:chartPatterns
 const families=market||typeof chartFamilies==='undefined'?null:chartFamilies
 const data={...sample.data,...patterns?.data,...families?.data}
 const isFamily=kind=>families&&Object.hasOwn(families.data,kind)
 function extensionFor(kind){
   if(isFamily(kind))return families
   if(patterns&&Object.hasOwn(patterns.data,kind))return patterns
   return null
 }
 const plots=Object.keys(data)
 // Canvas, ink, series A/B, grid, line width, bar spacing and dot shape.
 const styles=[
  ['f7f2e6','32291e','a03422','364853','h',2.3,.71,'o'],
  ['f7efdc','423126','984726','67603c','off',1.7,.48,'o'],
  ['fffdf7','171615','b32626','171615','off',3,.88,'s'],
  ['faf4f8','3c2340','9b356d','22658c','dot',2,.55,'d'],
  ['e6eaed','262b30','226381','ad3f28','white',1.7,.81,'o'],
  ['f9fbff','202735','264eda','8e4f22','h',2.4,.72,'s'],
  ['f0f7ff','112d42','075b91','854215','dot',2.3,.68,'o'],
  ['ffffff','1b1b1b','161616','555555','off',1.65,.42,'o'],
  ['1f2228','edf1f7','a1efbc','ffcd84','grid',1.9,.66,'d'],
  ['0f2139','e8f2fc','73cdff','ffd080','grid',2.4,.74,'d'],
  ['12241e','e7f8ed','81f79f','fff195','dot',1.7,.57,'s'],
  ['191331','f7f3ff','ff96db','89e3ff','h',2.65,.68,'o'],
  ['221f40','fffadf','e4f372','a7c7ff','grid',2.6,.79,'s'],
  ['e4f2f0','163e40','08695f','764277','off',2.6,.56,'o'],
  ['f3eddb','263c29','356433','875236','h',1.7,.44,'o'],
  ['f2f1ec','171c27','1540b5','ac3d19','off',3.2,.9,'s'],
  ['fff4eb','282329','942f5d','245985','dot',2.1,.6,'o'],
  ['101d2d','e5edf7','73e2c1','ffcb88','grid',2.2,.72,'s'],
  ['fcf7ed','2f2931','a5461d','135b73','h',2.5,.68,'s'],
  ['f5f2e9','252b22','3a6041','6a431c','off',1.7,.52,'s'],
  ['f0f3fa','1b2440','344b9a','733e83','off',2.2,.66,'s'],
  ['161f31','ecf1fa','69bcee','edb086','off',2.6,.71,'d'],
  ['f6f3fb','272038','534897','923b55','h',2.25,.64,'o'],
  ['122535','e8f6fb','72dfe9','ffc385','grid',2.35,.72,'d'],
  ['f8f2e7','282525','8b3c56','085c67','off',2.1,.69,'o'],
  ['102c2e','eaf6ee','8fe1b4','ffd090','off',2.2,.70,'o'],
  ['fff3e9','302434','9e3759','365a92','off',2,.66,'s'],
  ['122034','e7eff7','86ceff','ffc482','grid',2.1,.66,'d'],
  ['eef1e7','202e24','3c6543','814b32','off',1.9,.61,'o'],
  ['1b223b','edf2ff','91b8fe','f2a3bb','off',2.2,.66,'d'],
  ['f5ecf7','36213c','794695','236e6e','h',1.9,.62,'o'],
  ['f8f1d8','251f26','803f43','175f6a','off',2,.68,'s'],
  ['201a30','f1e9ff','baaeff','75d8e5','off',2.25,.69,'d'],
  ['eef4f7','182d40','275d85','844325','h',2.15,.74,'s']
 ]
 function profile(r,use=false){
   const i=+r[0].slice(1),[S,F,T,M]=r[4].split(' ')
   let [base,ink,A,B,grid,line,bar,dot]=styles[i-1]
   const pick=k=>use?chosen.find(x=>x[0]===k):null
   const tm=pick('T')||T, dark=+tm.slice(1)>=5
   if(tm!==T){
    ;[base,ink,A]=list[tm][4].replaceAll('#','').split(' ')
    B=ink
    if(grid==='white')grid='h'
   }
   if(i===8)A=B=ink
   const font=pick('F')||F
   return {i,S,F:font,T:tm,M:pick('M')||M,dark,grid,line,bar,dot,
    base:'#'+base,ink:'#'+ink,A:'#'+A,B:'#'+B,
    up:!market?'#'+A:i===8?'#'+ink:dark?'#ff929b':'#a82328',down:!market?'#'+B:i===8?'#'+ink:dark?'#70debc':'#006758'}
 }
 function labels(k,idx,vis=[true,true]){
   const [,unit,list,cols,fmt]=data[k],row=list[idx]
   const cells=row.map((v,i)=>fmt[i](v))
   const key=cells[0]+(k==='热力'?' · '+cells[1]:'')
   const extension=extensionFor(k)
   if(extension)return {key,vals:extension.values(k,cells),cells}
   let vals=cells.slice(k==='热力'?2:1).map(v=>v+(unit==='%'?'%':unit==='点'?'':' '+unit))
   if(k==='折线')vals=vals.map((v,i)=>sample.series[i]+' '+v).filter((_,i)=>vis[i])
   if(k==='散点')vals=vals.map((v,i)=>sample.scatter[i]+' '+v)
   if(k==='区间')vals=vals.map((v,i)=>['P10','P50','P90'][i]+' '+v)
   if(k==='蜡烛')vals=vals.map((v,i)=>'首高低末'[i]+' '+v)
   if(k==='环形')vals=[cells[1]+' '+data[sample.bar][1],cells[2]+'%']
   return {key,vals,cells}
 }
 // Mix each heat cell to a solid sRGB color so the label contrast is predictable.
 function thermal(c,v){
   const color=v>=0?c.up:c.down
   const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16))
   const alpha=.085+.89*Math.min(1,Math.abs(v)/5),target=rgb(color)
   const bg=rgb(c.base).map((a,i)=>Math.round(a*(1-alpha)+target[i]*alpha))
   const lum=x=>x.reduce((sum,v,j)=>sum+[.2126,.7152,.0722][j]*(v<=10?v/3294.6:((v/255+.055)/1.055)**2.4),.05)
   const l=lum(bg),ink=lum(rgb(c.ink))
   const text=Math.max(l,ink)/Math.min(l,ink)>=4.6?c.ink:l/.05>1.05/l?'#000000':'#ffffff'
   return ['#'+bg.map(x=>x.toString(16).padStart(2,'0')).join(''),text]
 }
 function patternInfo(kind){
   const extension=extensionFor(kind)
   if(!extension)return null
   const entry=atlasData.find(row=>row[0][0]==='V'&&row[5]===kind&&row[6].includes('/'))
   const code=isFamily(kind)?'assets/studio/chart-families.js 和 assets/studio/chart-family-render.js':'assets/studio/chart-patterns.js'
   return {instructions:extension.guidance[kind],source:entry?'assets/chart-sources/'+entry[6]:null,code}
 }
 return {sample,plots,data,profile,labels,percent,amount,total,thermal,patternInfo,isFamily}
})()
